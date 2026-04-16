const express = require("express");
const path = require("path");
const https = require("https");
const expressLayouts = require("express-ejs-layouts");
const dotenv = require("dotenv");
dotenv.config();
const db = require('./db');
const crypto = require('crypto');
const { createServer } = require("http");
const socketIo = require('socket.io');
const { fetchRustInventoryWithPrices, isValidSteamId64 } = require('./utils/steamInventory');

// --- Authentication & Session Packages ---
const session = require("express-session");
const passport = require("passport");
const SteamStrategy = require("passport-steam").Strategy;

const configuredSocketCorsOrigins = (
  process.env.SOCKET_IO_CORS_ORIGIN ||
  process.env.REALM ||
  "http://localhost:3001"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = express();
const server = createServer(app);
const io = socketIo(server, {
  cors: {
    origin: configuredSocketCorsOrigins.length === 1
      ? configuredSocketCorsOrigins[0]
      : configuredSocketCorsOrigins,
    methods: ["GET", "POST"],
    credentials: true
  }
});

// Global battles store
const globalBattles = new Map();
const battlesStore = []; // Main battles array for WebSocket system
let battleIdCounter = 100000;

// Global battle timers that persist across user sessions
if (!global.battleTimers) {
  global.battleTimers = new Map();
}

// Make io available to routes
app.set('io', io);
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

// Remove conflicting battle system - using WebSocket system only

// Initialize empty battles store
battlesStore.length = 0;

// Generate hash for provably fair
function generateHash() {
  const chars = 'abcdef0123456789';
  let hash = '';
  for (let i = 0; i < 64; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

// Generate server seed for provably fair
function generateServerSeed() {
  return crypto.randomBytes(32).toString('hex');
}

// Battles are stored in-memory only (battlesStore array)

// Define house bot avatars for Raid
const RAID_AVATARS = [
  '/static/img/Raid1.png',
  '/static/img/Raid2.png',
  '/static/img/Raid3.png',
  '/static/img/Raid4.png',
  '/static/img/Raid5.png',
  '/static/img/Raid6.png',
  '/static/img/Raid7.png',
  '/static/img/Raid8.png',
  '/static/img/Raid9.png',
  '/static/img/Raid10.png'
];

const battleReplays = new Map();

// In-memory store for the current jackpot game
let currentJackpotGame = {
  id: `jackpot_${Date.now()}`,
  status: 'waiting', // waiting, counting, rolling, finished
  deposits: [],
  total_tickets: 0,
  winner: null,
  server_seed: null,
  server_seed_hash: null,
  client_seed: null, // Will be set by the first depositor
  nonce: 0,
  roll_result: null,
  countdown_timer: null,
  countdown_duration: 10, // 10 seconds
  countdown_start_time: null
};


let nextBattleId = 1000;

// --- IMPORTANT: Replace with your actual domain and Steam API Key ---
const STEAM_API_KEY = process.env.STEAM_API_KEY;
const RAW_REALM = process.env.REALM || `http://localhost:${PORT}`; // Use your actual domain in production
const REALM = RAW_REALM.replace(/\/+$/, '');

if (!STEAM_API_KEY || STEAM_API_KEY === "YOUR_STEAM_API_KEY_HERE" || STEAM_API_KEY === "ABF4F51D2162DB6A10E47B5172ED1890") {
  console.warn("\n[WARN] STEAM_API_KEY is not set correctly in your .env file. Steam login will fail.");
  console.warn("Please get a key from https://steamcommunity.com/dev/apikey and add it to your .env file.\n");
}
console.log(`[INFO] REALM set to: ${REALM}`);

// If running behind a proxy (e.g., ngrok, Heroku), trust the proxy so callbacks use the correct protocol
app.set("trust proxy", 1);

// View engine (EJS + Layouts)
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(expressLayouts);
app.set("layout", "layouts/base"); // default layout
app.set("layout extractScripts", true);
app.set("layout extractStyles", true);

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  const csp = process.env.CONTENT_SECURITY_POLICY;
  if (csp) {
    res.setHeader("Content-Security-Policy", csp);
  }
  next();
});

// --- Session and Passport Configuration ---
const configuredSessionSecret = process.env.SESSION_SECRET;
if (!configuredSessionSecret || configuredSessionSecret === "replace-this-secret") {
  if (process.env.NODE_ENV === "production") {
    throw new Error("SESSION_SECRET must be set in production");
  }
  console.warn("[WARN] SESSION_SECRET is not configured; using a temporary in-memory secret.");
}

const sessionSecret =
  configuredSessionSecret && configuredSessionSecret !== "replace-this-secret"
    ? configuredSessionSecret
    : crypto.randomBytes(32).toString("hex");
const useSecureCookies =
  process.env.COOKIE_SECURE === "true" ||
  (process.env.COOKIE_SECURE !== "false" && process.env.NODE_ENV === "production");

app.use(
  session({
    name: "raidbet.sid",
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      secure: useSecureCookies,
      httpOnly: true,
      sameSite: process.env.COOKIE_SAMESITE || "lax",
      maxAge: Number(process.env.SESSION_MAX_AGE_MS || 7 * 24 * 60 * 60 * 1000),
    },
  })
);

app.use(passport.initialize());
app.use(passport.session());

passport.serializeUser((user, done) => {
  done(null, user);
});

passport.deserializeUser((obj, done) => {
  done(null, obj);
});

// --- Steam Strategy ---
passport.use(
  new SteamStrategy(
    {
      returnURL: `${REALM}/auth/steam/return`,
      realm: REALM,
      apiKey: STEAM_API_KEY
    },
    (identifier, profile, done) => {
      try {
        const steamid = profile.id;
        const displayName = profile.displayName || '';
        const avatarHash = (profile._json && profile._json.avatarhash) || '';

        db.prepare(`
          INSERT INTO users (steamid, display_name, avatar_hash, double_down_enabled, updated_at)
          VALUES (@steamid, @display_name, @avatar_hash, 1, CURRENT_TIMESTAMP)
          ON CONFLICT(steamid) DO UPDATE SET
            display_name = excluded.display_name,
            avatar_hash = excluded.avatar_hash,
            updated_at = CURRENT_TIMESTAMP
        `).run({ steamid, display_name: displayName, avatar_hash: avatarHash });

        profile.identifier = identifier;
        return done(null, profile);
      } catch (e) {
        console.error('Steam auth error:', e);
        return done(e);
      }
    }
  )
);

// Make user available in all templates
app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

// --- Authentication Routes ---
app.get('/auth/steam',
  passport.authenticate('steam', { failureRedirect: '/auth/failure' }),
  function(req, res) {
    // This function is not called, as the user is redirected to Steam.
    res.redirect('/');
  }
);

app.get('/auth/steam/return',
  (req, res, next) => {
    passport.authenticate('steam', (err, user, info) => {
      if (err) {
        console.error('Steam auth error:', err);
        return res.redirect('/auth/failure');
      }
      if (!user) {
        console.error('Steam auth failed: no user returned');
        return res.redirect('/auth/failure');
      }
      req.logIn(user, (err) => {
        if (err) {
          console.error('Login error:', err);
          return res.redirect('/auth/failure');
        }
        return res.redirect('/');
      });
    })(req, res, next);
  }
);

app.get("/auth/failure", (req, res) => {
  res
    .status(401)
    .send(
      "Steam authentication failed. Check your STEAM_API_KEY and REALM configuration."
    );
});

// --- Logout Route ---
app.get("/logout", (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});

// Serve static files (css, js, images)
app.use("/static", express.static(path.join(__dirname, "static")));

// --- Routes ---

// Session check endpoint
app.get('/api/check-session', (req, res) => {
  res.json({ loggedIn: !!req.user });
});

// Enhanced user endpoint with Steam profile data
app.get('/api/user', (req, res) => {
  if (!req.user) return res.json({ data: { logged_in: false } });
  
  // Fetch from DB for trade_url, balance etc.
  const row = db.prepare('SELECT display_name, avatar_hash, trade_url, balance FROM users WHERE steamid = ?').get(req.user.id) || {};
  
  return res.json({
    data: {
      logged_in: true,
      steamid: req.user.id,
      username: row.display_name || req.user.displayName || '',
      avatarhash: row.avatar_hash || (req.user._json && req.user._json.avatarhash) || '',
      avatar_url: `https://avatars.steamstatic.com/${row.avatar_hash || (req.user._json && req.user._json.avatarhash) || 'default'}_full.jpg`,
      trade_url: row.trade_url || null,
      profile_url: `https://steamcommunity.com/profiles/${req.user.id}`,
      balance: row.balance || 0,
      shop_balance: row.balance || 0,
      // Enhanced profile data
      level: {
        level: 1,
        exp: 0
      },
      verification: {
        steam_verified: true,
        owns_rust: true,
        trade_verified: !!row.trade_url
      },
      won: 0,
      deposited: 0
    }
  });
});

// User balance endpoint
app.get('/api/user/balance', (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Not authenticated' });
  
  const row = db.prepare('SELECT balance FROM users WHERE steamid = ?').get(req.user.id) || {};
  return res.json({ balance: row.balance || 0 });
});

// Homepage
app.get("/", (req, res) => {
  res.render("index", { title: "Welcome to RaidBet" });
});

// Require login for protected pages
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated && req.isAuthenticated()) {
    // Check if user is banned
    const user = db.prepare('SELECT banned FROM users WHERE steamid = ?').get(req.user.id);
    if (user && user.banned === 1) {
      return res.status(403).send('Your account has been banned. Contact administrator.');
    }
    return next();
  }
  return res.redirect('/auth/steam');
}

function isDebugModeEnabled() {
  return process.env.ENABLE_DEBUG_ENDPOINTS === 'true';
}

function ensureAdminApi(req, res, next) {
  if (!(req.isAuthenticated && req.isAuthenticated())) {
    return res.status(401).json({ success: false, error: 'Authentication required' });
  }
  if (!isAdmin(req.user.id)) {
    return res.status(403).json({ success: false, error: 'Admin access required' });
  }
  return next();
}

function ensureDebugAccess(req, res, next) {
  if (!isDebugModeEnabled()) {
    return res.status(404).json({ success: false, error: 'Endpoint not available' });
  }
  return ensureAdminApi(req, res, next);
}

// Battles page (public view, actions require login)
app.get("/battles", (req, res) => {
  res.render("battle", { title: "Battles" });
});

// Battle page (alias for battles)
app.get("/battle", (req, res) => {
  res.render("battle", { title: "Battles" });
});

// Socket.IO connection handling for jackpot and battles
io.on('connection', (socket) => {
  console.log('🔗 Socket.IO client connected:', socket.id);
  
  // Send initial data when client connects
  try {
    // Send welcome message
    socket.emit('connection', { status: 'connected', timestamp: Date.now() });
    
    // Load fresh battles from database
    loadOpenBattles();
    
    // Send current battles list to new clients
    const activeBattles = battlesStore.filter(battle => battle.status === 0 || battle.status === 1);
    socket.emit('new game', { data: activeBattles });
    console.log(`📤 Sent ${activeBattles.length} active battles to new client`);
    
    // Send battle stats
    const totalValue = activeBattles.reduce((sum, battle) => sum + (battle.total || 0), 0);
    socket.emit('battle stats', { 
      total: totalValue, 
      count: activeBattles.length 
    });
    
    // Send current jackpot state
    const safeJackpot = {
      id: currentJackpotGame.id,
      status: currentJackpotGame.status,
      deposits: currentJackpotGame.deposits,
      total_tickets: currentJackpotGame.total_tickets,
      countdown: getRemainingCountdown(),
      server_seed_hash: currentJackpotGame.server_seed_hash,
      winner: currentJackpotGame.winner
    };
    socket.emit('jackpot_update', safeJackpot);
    
  } catch (error) {
    console.error('Error sending initial data to Socket.IO client:', error);
  }
  
  // Handle jackpot events
  socket.on('joinJackpotRoom', () => {
    socket.join('jackpot');
    console.log(`Client ${socket.id} joined jackpot room`);
  });
  
  socket.on('jackpot:getState', () => {
    const safeJackpot = {
      id: currentJackpotGame.id,
      status: currentJackpotGame.status,
      deposits: currentJackpotGame.deposits,
      total_tickets: currentJackpotGame.total_tickets,
      countdown: getRemainingCountdown(),
      server_seed_hash: currentJackpotGame.server_seed_hash,
      winner: currentJackpotGame.winner
    };
    socket.emit('jackpot:state', safeJackpot);
  });
  
  socket.on('jackpot:mockDeposit', (data) => {
    console.log('Received mock deposit:', data);
    
    // Add mock deposit to jackpot
    if (currentJackpotGame.status === 'waiting' || currentJackpotGame.status === 'counting') {
      const newDeposit = {
        steamid: data.steamid,
        name: data.name,
        avatar: data.avatar,
        amount: data.amount,
        items: [{
          id: `mock_${Date.now()}`,
          name: 'Mock Item',
          price: data.amount,
          image: data.avatar
        }],
        created_at: Date.now()
      };
      
      const wasWaiting = currentJackpotGame.status === 'waiting';
      
      currentJackpotGame.deposits.push(newDeposit);
      currentJackpotGame.total_tickets += data.amount;
      
      // Broadcast updated state to all clients
      const updatedState = {
        id: currentJackpotGame.id,
        status: currentJackpotGame.status,
        deposits: currentJackpotGame.deposits,
        total_tickets: currentJackpotGame.total_tickets,
        countdown: getRemainingCountdown(),
        server_seed_hash: currentJackpotGame.server_seed_hash,
        winner: currentJackpotGame.winner
      };
      
      io.emit('jackpot_update', updatedState);
      
      if (wasWaiting && currentJackpotGame.deposits.length >= 2) {
        startJackpotCountdown();
      }
    }
  });
  
  // Handle battle events
  socket.on('request_battles', (data) => {
    loadOpenBattles();
    
    const activeBattles = battlesStore.filter(battle => battle.status === 0 || battle.status === 1);
    const totalValue = activeBattles.reduce((sum, battle) => sum + (battle.total || 0), 0);
    
    socket.emit('new game', { data: activeBattles });
    socket.emit('battle stats', { total: totalValue, count: activeBattles.length });
    console.log(`🔄 Sent battle sync to client: ${activeBattles.length} battles`);
  });
  
  socket.on('ping', () => {
    socket.emit('pong', { timestamp: Date.now() });
  });
  
  socket.on('subscribe_battles', () => {
    socket.battleSubscribed = true;
    console.log('🔔 Client subscribed to battle updates');
  });
  
  socket.on('heartbeat', () => {
    socket.emit('heartbeat_ack', { timestamp: Date.now() });
    const currentBattles = battlesStore.filter(battle => battle.status === 0 || battle.status === 1);
    if (currentBattles.length > 0) {
      socket.emit('new game', { data: currentBattles });
    }
  });
  
  socket.on('disconnect', () => {
    console.log(`🔌 Socket.IO client disconnected: ${socket.id}`);
  });
  





});

// Broadcast function using Socket.IO only
function broadcastToClients(event, data) {
  io.emit(event, data);
}

// Broadcast battle list update to all clients
function broadcastBattleListUpdate() {
  const activeBattles = battlesStore.filter(battle => battle.status === 0 || battle.status === 1);
  const totalValue = activeBattles.reduce((sum, battle) => sum + (battle.total || 0), 0);
  
  // Send battles list
  broadcastToClients('new game', { data: activeBattles });
  
  // Send updated stats
  broadcastToClients('battle stats', { 
    total: totalValue, 
    count: activeBattles.length 
  });
  
  console.log(`🔄 Broadcasted battle list update: ${activeBattles.length} active battles, $${(totalValue/100).toFixed(2)} total`);
}

// Example usage for battle updates
function updateBattle(battleId, updatedData) {
  // Update battle in database
  db.prepare('UPDATE battles SET data = ? WHERE id = ?').run(JSON.stringify(updatedData), battleId);

  // Broadcast update to all clients
  broadcastToClients('battle:updated', { id: battleId, ...updatedData });
}

// Example usage for new battle creation
function createBattle(newBattleData) {
  // Insert new battle into database
  const result = db.prepare('INSERT INTO battles (data) VALUES (?)').run(JSON.stringify(newBattleData));
  const battleId = result.lastInsertRowid;

  // Broadcast new battle to all clients
  broadcastToClients('battle:created', { id: battleId, ...newBattleData });
}

// Start battle countdown
function startBattleCountdown(battleId) {
  try {
    const battle = battlesStore.find(b => b.id_ === battleId);
    if (!battle) return;
    
    battle.status = 1;
    console.log(`[BATTLE] Starting countdown for battle ${battleId}`);
    
    // Broadcast battle starting
    broadcastToClients('battle:starting', {
      id: battleId,
      countdown: 10
    });
    
    // After 10 seconds, roll the battle
    setTimeout(() => {
      rollBattle(battleId);
    }, 10000);
    
  } catch (error) {
    console.error('Error starting battle countdown:', error);
  }
}

// Roll battle and determine winner
async function rollBattle(battleId) {
  try {
    const battle = battlesStore.find(b => b.id_ === battleId);
    if (!battle || battle.status !== 1) return;
    
    // Generate random seed
    const randomSeed = crypto.randomBytes(16).toString('hex');
    const combined = battle.server_seed + randomSeed;
    const rollResult = generateTicket(combined);
    
    // Determine winner
    const players = [];
    let totalValue = 0;
    
    for (let i = 1; i <= battle.players; i++) {
      if (battle[`player_${i}`]) {
        players.push(battle[`player_${i}`]);
        totalValue += battle[`player_${i}`].total;
      }
    }
    
    const winningValue = rollResult * totalValue;
    let currentValue = 0;
    let winner = players[0];
    
    for (const player of players) {
      currentValue += player.total;
      if (winningValue <= currentValue) {
        winner = player;
        break;
      }
    }
    
    // Update battle
    battle.status = 2;
    battle.roll_result = rollResult;
    battle.winner = winner;
    battle.random_seed = randomSeed;
    battle.completed_at = new Date().toISOString();
    
    // Broadcast battle completion
    broadcastToClients('battle:updated', battle);
    
    console.log(`[BATTLE] Battle ${battleId} completed. Winner: ${winner.username}`);
    
  } catch (error) {
    console.error('Error rolling battle:', error);
  }
}

// Load battles function - now includes open battle state
function loadOpenBattles() {
  try {
    // Clear existing battles
    battlesStore.length = 0;
    
    // Load active battles from database (including open state)
    const activeBattles = db.prepare('SELECT * FROM battles WHERE status IN (0, 1) AND is_open = 1').all();
    
    activeBattles.forEach(row => {
      try {
        // Skip battles with null or empty data
        if (!row.data || row.data.trim() === '') {
          console.warn(`Skipping battle ID ${row.id}: no data`);
          return;
        }
        
        const battle = JSON.parse(row.data);
        if (battle && typeof battle === 'object') {
          battle.id_ = row.id;
          battle.is_open = row.is_open === 1;
          battle.ended_at = row.ended_at;
          battlesStore.push(battle);
        } else {
          console.warn(`Skipping invalid battle data for ID ${row.id}: data is null or not an object`);
        }
      } catch (e) {
        console.warn(`Skipping battle ID ${row.id}: JSON parse error - ${e.message}`);
      }
    });
    
    console.log(`Loaded ${battlesStore.length} open battles from database`);
  } catch (error) {
    console.error('Error loading battles:', error);
  }
}

// Clear all battles on server start
battlesStore.length = 0;
globalBattles.clear();

// Clear battles from database
try {
  db.prepare('DELETE FROM battles WHERE status IN (0, 1)').run();
  console.log('✅ Cleared all existing battles from database');
} catch (e) {
  console.error('Error clearing battles:', e);
}



// Jackpot page (public view, actions require login)
app.get("/jackpot", (req, res) => {
  res.render("jackpot", { title: "Jackpot" });
});



// Profile page (protected)
app.get("/profile", ensureAuthenticated, (req, res) => {
  res.render("profile", { title: "My Profile" });
});

// Affiliates page
app.get("/affiliates", (req, res) => {
  res.render("affiliates", { title: "Affiliates" });
});

// Terms page
app.get("/terms", (req, res) => {
  res.render("terms", { title: "Terms of Service" });
});

// Provably Fair page
app.get("/provablyfair", (req, res) => {
  res.render("provablyfair", { title: "Provably Fair" });
});

app.get("/provably-fair", (req, res) => {
  res.render("provablyfair", { title: "Provably Fair" });
});

// Provably Fair API endpoints
const ProvablyFairSystem = require('./utils/provablyFair');
const RandomOrgService = require('./utils/randomOrg');
const provablyFair = new ProvablyFairSystem();
const randomOrg = new RandomOrgService(process.env.RANDOM_ORG_API_KEY || 'your-api-key-here');

// Simple chance replacement
function generateTicket(seed) {
  const hash = crypto.createHash('sha256').update(seed).digest('hex');
  const decimal = parseInt(hash.substring(0, 8), 16);
  return decimal / 0x100000000;
}

// Get round/game verification data by ID
app.get('/api/verify-round/:gameId', (req, res) => {
  try {
    const gameId = req.params.gameId;
    
    // Check battles in database
    const battle = db.prepare('SELECT * FROM battles WHERE id = ? AND status = 2').get(Number(gameId));
    
    if (battle) {
      // Battle found and completed
      return res.json({
        success: true,
        roundId: battle.id,
        gameType: `${battle.players}v${battle.players} Battle`,
        serverSeed: battle.server_seed,
        serverSeedHash: battle.server_seed_hash,
        randomSeed: battle.random_seed,
        ticket: battle.roll_result,
        timestamp: battle.completed_at || battle.created_at,
        randomSource: battle.random_source || 'fallback',
        hash: battle.hash
      });
    }
    
    // Check if battle exists but not completed
    const incompleteBattle = db.prepare('SELECT * FROM battles WHERE id = ?').get(Number(gameId));
    if (incompleteBattle) {
      return res.json({
        success: false,
        error: 'Battle not completed yet'
      });
    }
    
    return res.status(404).json({
      success: false,
      error: 'Game not found'
    });
  } catch (error) {
    console.error('Verify round error:', error);
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Verify round with seeds
app.post('/api/verify-round', (req, res) => {
  try {
    const { serverSeed, randomSeed } = req.body;
    
    if (!serverSeed) {
      return res.status(400).json({
        success: false,
        error: 'Server seed is required'
      });
    }
    
    // Generate ticket using the same method as battles
    const ticket = provablyFair.generateTicket(serverSeed, randomSeed);
    const serverSeedHash = provablyFair.hashServerSeed(serverSeed);
    
    return res.json({
      success: true,
      verification: {
        serverSeed: serverSeed,
        randomSeed: randomSeed || null,
        mod: randomSeed ? `${serverSeed}-${randomSeed}` : serverSeed,
        serverSeedHash: serverSeedHash,
        calculatedTicket: ticket
      }
    });
  } catch (error) {
    console.error('Verify round calculation error:', error);
    return res.status(500).json({
      success: false,
      error: 'Verification calculation failed'
    });
  }
});

// Shop page
app.get("/shop", (req, res) => {
  res.render("shop", { title: "Shop" });
});



// Upgrader page
app.get("/upgrader", (req, res) => {
  res.render("upgrader", { title: "Upgrader" });
});

// Blackjack page
app.get("/blackjack", (req, res) => {
  res.render("blackjack", { title: "Blackjack" });
});

// --- API ROUTES ---

// Using WebSocket battle system only

// Get all active battles (for main.js compatibility)
app.get('/api/battles/active', (req, res) => {
  try {
    const activeBattles = battlesStore.filter(battle => battle.status === 0 || battle.status === 1);
    res.json({ success: true, data: activeBattles });
  } catch (error) {
    console.error('Error getting active battles:', error);
    res.json({ success: false, data: [] });
  }
});

// Get battles for main.js Games() function
app.get('/api/games', (req, res) => {
  try {
    const activeBattles = battlesStore.filter(battle => battle.status === 0 || battle.status === 1);
    const totalValue = activeBattles.reduce((sum, battle) => sum + (battle.total || 0), 0);
    
    res.json({ 
      data: {
        total: totalValue,
        games_len: activeBattles.length,
        data: activeBattles
      }
    });
  } catch (error) {
    console.error('Error getting games:', error);
    res.json({ data: { total: 0, games_len: 0, data: [] } });
  }
});



// Join battle endpoint
app.post('/api/join-battle', ensureAuthenticated, (req, res) => {
  try {
    const { battleId, playerName, playerAvatar, playerSteamid, seat } = req.body;
    
    // Find battle in battlesStore
    const battle = battlesStore.find(b => b.id_ === battleId && b.status === 0);
    if (!battle) {
      return res.status(404).json({ success: false, error: 'Battle not found or already started' });
    }
    
    const seatKey = `player_${seat}`;
    
    // Check if seat is available
    if (battle[seatKey]) {
      return res.status(400).json({ success: false, error: 'Seat already taken' });
    }
    
    // Add player to seat
    battle[seatKey] = {
      steamid: playerSteamid || req.user.id,
      username: playerName || req.user.displayName || `Player${seat}`,
      avatar_url: playerAvatar || `https://avatars.steamstatic.com/${req.user._json?.avatarhash || 'default'}_full.jpg`,
      total: 1000,
      seat: seat
    };
    
    battle.entries++;
    battle.total += 1000;
    
    console.log(`[BATTLE] Player ${battle[seatKey].username} joined battle ${battleId}`);
    
    // Check if battle is full and start it
    if (battle.entries >= battle.players) {
      battle.status = 1;
      console.log(`[BATTLE] Battle ${battleId} is now full, starting...`);
      checkAndStartBattle(battle);
    }
    
    // Update database
    db.prepare('UPDATE battles SET data = ?, entries = ?, total = ? WHERE id = ?')
      .run(JSON.stringify(battle), battle.entries, battle.total, battleId);
    
    // ENHANCED: Immediate real-time synchronization to ALL clients
    broadcastToClients('battle:updated', battle);
    broadcastBattleListUpdate();
    
    console.log(`[SYNC] ✅ Battle ${battleId} join synchronized to all connected clients`);
    
    res.json({ success: true, battle });
  } catch (error) {
    console.error('Error joining battle:', error);
    res.status(500).json({ success: false, error: 'Failed to join battle' });
  }
});

// Backward-compatible join endpoint used by legacy frontend.
app.post('/api/battles/join/:id', ensureAuthenticated, (req, res) => {
  try {
    const battleId = Number(req.params.id);
    if (!Number.isInteger(battleId)) {
      return res.status(400).json({ success: false, error: 'Invalid battle id' });
    }

    const battle = battlesStore.find((b) => b.id_ === battleId && b.status === 0);
    if (!battle) {
      return res.status(404).json({ success: false, error: 'Battle not found or already started' });
    }

    const requestedSeat = Number(req.body?.seat);
    const seat =
      Number.isInteger(requestedSeat) && requestedSeat >= 1 && requestedSeat <= battle.players
        ? requestedSeat
        : Array.from({ length: battle.players }, (_, index) => index + 1).find(
            (candidateSeat) => !battle[`player_${candidateSeat}`]
          );

    if (!seat) {
      return res.status(400).json({ success: false, error: 'Battle is full' });
    }

    const seatKey = `player_${seat}`;
    battle[seatKey] = {
      steamid: req.user.id,
      username: req.user.displayName || `Player${seat}`,
      avatar_url: `https://avatars.steamstatic.com/${req.user._json?.avatarhash || 'default'}_full.jpg`,
      total: 1000,
      seat: seat,
    };

    battle.entries++;
    battle.total += 1000;
    db.prepare('UPDATE battles SET data = ?, entries = ?, total = ? WHERE id = ?')
      .run(JSON.stringify(battle), battle.entries, battle.total, battleId);

    broadcastToClients('battle:updated', battle);
    broadcastBattleListUpdate();

    return res.json({ success: true, battle, seat });
  } catch (error) {
    return res.status(500).json({ success: false, error: 'Failed to join battle' });
  }
});



// Call a house bot to join a battle
app.post('/api/call-bot', ensureAuthenticated, (req, res) => {
  // Prevent caching issues
  res.set('Cache-Control', 'no-cache, no-store, must-revalidate');
  res.set('Pragma', 'no-cache');
  res.set('Expires', '0');
  
  console.log('Call bot endpoint hit with body:', req.body);
  try {
    const battleId = req.body.battleId || req.body.battle_id;
    const battle = battlesStore.find(b => b.id === Number(battleId));

    if (!battle) {
      return res.status(404).json({ success: false, error: 'Battle not found' });
    }

    // Security check: Only the creator can call a bot.
    const isCreator = (battle.creator && battle.creator.steamid === req.user.id) || 
                     (battle.creator_steamid && battle.creator_steamid === req.user.id) ||
                     (battle.player_1 && battle.player_1.steamid === req.user.id);
    if (!isCreator) {
      return res.status(403).json({ success: false, error: 'Only the battle creator can call a bot.' });
    }

    if (battle.status !== 0) {
      return res.status(400).json({ success: false, error: 'Battle has already started or is completed.' });
    }

    // Use the specific seat requested
    const { seat } = req.body;
    if (!seat || battle[`player_${seat}`]) {
      return res.status(400).json({ success: false, error: 'Seat not available or not specified.' });
    }

    // Create Raid bot with unique avatar for this battle
    if (!battle.used_bot_avatars) {
      battle.used_bot_avatars = [];
    }
    // Find avatars that are not yet used in this specific battle
    const availableAvatars = RAID_AVATARS.filter(avatar => !battle.used_bot_avatars.includes(avatar));
    let selectedAvatar;

    if (availableAvatars.length > 0) {
      selectedAvatar = availableAvatars[Math.floor(Math.random() * availableAvatars.length)];
    } else {
      // Fallback: if all unique avatars are used (e.g., >10 bots in one battle), reuse one.
      console.warn(`[WARN] All unique bot avatars used for battle ${battleId}. Reusing an avatar.`);
      selectedAvatar = RAID_AVATARS[Math.floor(Math.random() * RAID_AVATARS.length)];
    }
    battle.used_bot_avatars.push(selectedAvatar);
    
    const bot = {
      username: 'Raid',
      avatar_url: selectedAvatar,
      steamid: `housebot_raid_${Date.now()}`
    };
    // Generate bot items with exact total matching
    const minValue = battle.joinRange ? battle.joinRange.min : 100;
    const maxValue = battle.joinRange ? battle.joinRange.max : 5000;
    const targetValue = Math.random() < 0.5 ? minValue : maxValue; // Fair: use min or max
    const itemCount = Math.floor(Math.random() * 3) + 2;
    
    const botItems = [];
    let remainingValue = targetValue;
    
    for (let i = 0; i < itemCount; i++) {
      let itemPrice;
      if (i === itemCount - 1) {
        // Last item gets exact remaining value
        itemPrice = remainingValue;
      } else {
        // Other items get random portion, but ensure last item gets at least 1
        const maxForThisItem = remainingValue - (itemCount - i - 1);
        itemPrice = Math.floor(Math.random() * maxForThisItem) + 1;
        remainingValue -= itemPrice;
      }
      
      botItems.push({
        id: `bot_item_${i}_${Date.now()}`,
        name: `Bot Item ${i + 1}`,
        price: itemPrice,
        image: 'static/img/heads.png'
      });
    }
    
    const botTotal = targetValue; // Exact total, no rounding errors

    // Add the bot to the specific seat
    battle[`player_${seat}`] = {
      steamid: bot.steamid,
      username: bot.username,
      avatar_url: bot.avatar_url,
      items: botItems,
      total: botTotal,
      seat: Number(seat)
    };
    battle.entries++;
    battle.total += botTotal;

    // Broadcast update to all clients
    broadcastToClients('battle:updated', { id: battle.id, ...battle });
    
    // Check if the battle is now full and start it
    checkAndStartBattle(battle);
    
    // Send updated battle list
    setTimeout(() => {
        broadcastBattleListUpdate();
    }, 150);

    return res.json({ success: true, message: `${bot.username} joined the battle!`, battle });
  } catch (e) {
    console.error('call-bot error', e);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Server time endpoint
app.get('/api/server_time', (req, res) => {
  res.json({ time: Date.now() });
});

// Clear battles function
function clearAllBattles() {
  const openCount = battlesStore.length;
  battlesStore.length = 0;
  globalBattles.clear();
  console.log(`✅ Cleared ${openCount} battles from memory`);
  return openCount;
}

// Update battle open/closed state
app.post('/api/battle/update-state', ensureAuthenticated, (req, res) => {
  try {
    const { battleId, isOpen } = req.body;
    
    if (!battleId) {
      return res.status(400).json({ success: false, error: 'Battle ID required' });
    }
    
    // Update database
    const result = db.prepare(`
      UPDATE battles 
      SET is_open = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(isOpen ? 1 : 0, battleId);
    
    if (result.changes > 0) {
      console.log(`Battle ${battleId} state updated: ${isOpen ? 'opened' : 'closed'}`);
      
      // Update in-memory battle if it exists
      const battle = battlesStore.find(b => b.id_ === battleId);
      if (battle) {
        battle.is_open = isOpen;
      }
      
      // Broadcast update to all clients
      broadcastToClients('battle:state_updated', { battleId, isOpen });
      
      return res.json({ success: true });
    } else {
      return res.status(404).json({ success: false, error: 'Battle not found' });
    }
  } catch (error) {
    console.error('Error updating battle state:', error);
    return res.status(500).json({ success: false, error: 'Failed to update battle state' });
  }
});

// Get open battles from database
app.get('/api/battles/open', (req, res) => {
  try {
    const openBattles = db.prepare(`
      SELECT id, players, status, entries, total, created_at, is_open, ended_at, data
      FROM battles 
      WHERE is_open = 1 AND status IN (0, 1)
      ORDER BY created_at DESC
    `).all();
    
    const battles = openBattles.map(row => {
      try {
        const battle = row.data ? JSON.parse(row.data) : {};
        return {
          ...battle,
          id_: row.id,
          is_open: row.is_open === 1,
          ended_at: row.ended_at
        };
      } catch (e) {
        return {
          id_: row.id,
          players: row.players,
          status: row.status,
          entries: row.entries,
          total: row.total,
          is_open: row.is_open === 1,
          ended_at: row.ended_at
        };
      }
    });
    
    return res.json({ success: true, battles });
  } catch (error) {
    console.error('Error getting open battles:', error);
    return res.status(500).json({ success: false, error: 'Failed to load open battles' });
  }
});

// Add balance to user (in cents)
function addBalance(steamid, amount) {
  const result = db.prepare(`
    UPDATE users SET balance = balance + @amount, updated_at = CURRENT_TIMESTAMP
    WHERE steamid = @steamid
  `).run({ steamid, amount });
  
  if (result.changes > 0) {
    const user = db.prepare('SELECT balance FROM users WHERE steamid = ?').get(steamid);
    console.log(`✅ Added $${(amount/100).toFixed(2)} to ${steamid}. New balance: $${(user.balance/100).toFixed(2)}`);
    return user.balance;
  } else {
    console.log(`❌ User ${steamid} not found`);
    return null;
  }
}

// Set balance for user (in cents)
function setBalance(steamid, amount) {
  const result = db.prepare(`
    UPDATE users SET balance = @amount, updated_at = CURRENT_TIMESTAMP
    WHERE steamid = @steamid
  `).run({ steamid, amount });
  
  if (result.changes > 0) {
    console.log(`✅ Set balance for ${steamid} to $${(amount/100).toFixed(2)}`);
    return amount;
  } else {
    console.log(`❌ User ${steamid} not found`);
    return null;
  }
}

// Debug: Clear battles endpoint
app.post('/api/clear-battles', ensureDebugAccess, (req, res) => {
  const cleared = clearAllBattles();
  res.json({ success: true, cleared });
});

// Also add GET version for easier testing
app.get('/api/clear-battles', ensureDebugAccess, (req, res) => {
  const openCount = db.prepare('SELECT COUNT(*) as count FROM battles WHERE status IN (0, 1)').get().count;
  db.prepare('DELETE FROM battles WHERE status IN (0, 1)').run();
  console.log(`Cleared ${openCount} open battles`);
  res.json({ success: true, cleared: openCount });
});

// Remove specific battle
app.get('/api/remove-battle/:battleId', ensureDebugAccess, (req, res) => {
  const battleId = Number(req.params.battleId);
  if (!Number.isInteger(battleId)) {
    return res.status(400).json({ success: false, message: 'Invalid battle id' });
  }

  const index = battlesStore.findIndex(b => b.id === battleId);
  if (index !== -1) {
    battlesStore.splice(index, 1);
    console.log(`Removed battle ${battleId}`);
    res.json({ success: true, message: `Battle ${battleId} removed` });
  } else {
    res.json({ success: false, message: `Battle ${battleId} not found` });
  }
});

// Debug: List all battles
app.get('/api/debug-battles', ensureDebugAccess, (req, res) => {
  const battles = battlesStore.map(b => ({
    id: b.id,
    status: b.status,
    entries: b.entries,
    players: b.players,
    creator: b.creator_steamid,
    hasPlayer1: !!b.player_1,
    hasPlayer2: !!b.player_2,
    hasPlayer3: !!b.player_3,
    hasPlayer4: !!b.player_4
  }));
  res.json({ battles, count: battles.length });
});

// Fix broken battles
app.get('/api/fix-battles', ensureDebugAccess, (req, res) => {
  let fixed = 0;
  battlesStore.forEach(battle => {
    if (battle.status === 0 && (!battle.creator_steamid || !battle.player_1)) {
      const index = battlesStore.findIndex(b => b.id === battle.id);
      if (index !== -1) {
        battlesStore.splice(index, 1);
        fixed++;
      }
    }
  });
  res.json({ success: true, fixed });
});

// Cancel battle endpoint
app.post('/api/cancel-battle', ensureAuthenticated, (req, res) => {
  const { battle_id } = req.body;
  const battle = battlesStore.find(b => b.id === Number(battle_id));
  
  if (!battle) {
    return res.status(404).json({ success: false, error: 'Battle not found' });
  }
  
  // Only creator can cancel
  const isCreator = (battle.creator && battle.creator.steamid === req.user.id) || 
                   (battle.creator_steamid && battle.creator_steamid === req.user.id) ||
                   (battle.player_1 && battle.player_1.steamid === req.user.id);
  if (!isCreator) {
    return res.status(403).json({ success: false, error: 'Only the battle creator can cancel.' });
  }
  
  if (battle.status !== 0) {
    return res.status(400).json({ success: false, error: 'Can only cancel waiting battles.' });
  }
  
  // Remove battle
  const index = battlesStore.findIndex(b => b.id === battle.id);
  if (index !== -1) {
    battlesStore.splice(index, 1);
    broadcastToClients('battle:removed', { id: battle.id });
    
    // Send updated battle list
    setTimeout(() => {
      broadcastBattleListUpdate();
    }, 100);
    
    return res.json({ success: true, message: 'Battle cancelled' });
  }
  
  return res.status(500).json({ success: false, error: 'Failed to cancel battle' });
});



// Enhanced battles store with replay system
// These are defined once at the top of the file

// Generate provably fair server seed
function generateServerSeed() {
  return crypto.randomBytes(32).toString('hex');
}

// Calculate provably fair result
function calculateFairResult(serverSeed, clientSeed, nonce) {
  const combined = serverSeed + (clientSeed || '') + nonce.toString();
  return generateTicket(combined);
}

// Transfer losing players' items to shop when bot wins
function transferLosingItemsToShop(battle, winner) {
  try {
    console.log(`[BOT WIN] Bot ${winner.username} won battle ${battle.id}. Transferring losing players' items to shop...`);
    
    // Get all losing players (everyone except the winner)
    const losingPlayers = [];
    for (let i = 1; i <= battle.players; i++) {
      const player = battle[`player_${i}`];
      if (player && player.steamid !== winner.steamid) {
        losingPlayers.push(player);
      }
    }
    
    let itemsTransferred = 0;
    
    // Transfer each losing player's items to shop
    losingPlayers.forEach(player => {
      if (player.items && Array.isArray(player.items)) {
        player.items.forEach(item => {
          // Determine category and rarity based on item name/price
          const category = determineItemCategory(item.name);
          const rarity = determineItemRarity(item.price);
          
          // Add item to shop database
          db.prepare(`
            INSERT INTO shop_items (name, price, stock, category, rarity, image, source, original_owner, battle_id)
            VALUES (?, ?, 1, ?, ?, ?, 'bot_win', ?, ?)
          `).run(
            item.name,
            item.price,
            category,
            rarity,
            item.image || '/static/img/heads.png',
            player.username,
            battle.id
          );
          
          itemsTransferred++;
        });
      }
    });
    
    console.log(`[BOT WIN] Transferred ${itemsTransferred} items from ${losingPlayers.length} losing players to shop`);
    
    // Emit shop update to all clients
    broadcastToClients('shop:update', {
      battleId: battle.id,
      itemsAdded: itemsTransferred,
      botWinner: winner.username
    });
    
  } catch (error) {
    console.error('[BOT WIN] Error transferring items to shop:', error);
  }
}

// Determine item category based on name
function determineItemCategory(itemName) {
  const name = itemName.toLowerCase();
  if (name.includes('ak-47') || name.includes('awp') || name.includes('m4a4') || name.includes('thompson') || name.includes('glock') || name.includes('usp')) {
    return 'weapon';
  }
  if (name.includes('knife') || name.includes('karambit') || name.includes('butterfly') || name.includes('bayonet')) {
    return 'knife';
  }
  if (name.includes('facemask') || name.includes('jacket') || name.includes('hazmat') || name.includes('armor')) {
    return 'armor';
  }
  if (name.includes('hammer') || name.includes('chainsaw') || name.includes('jackhammer')) {
    return 'tool';
  }
  if (name.includes('metal') || name.includes('scrap') || name.includes('oil') || name.includes('fuel')) {
    return 'resource';
  }
  return 'weapon'; // Default
}

// Determine item rarity based on price
function determineItemRarity(price) {
  if (price >= 10000) return 'mythical';  // $100+
  if (price >= 3000) return 'legendary';  // $30+
  if (price >= 1000) return 'rare';       // $10+
  return 'common';                        // Under $10
}

// Store battle replay data
function storeBattleReplay(battle) {
  const replayData = {
    ...battle,
    replay_stored_at: Date.now(),
    final_state: 'completed'
  };
  battleReplays.set(battle.id, replayData);
}

// This function now starts the roll animation by calculating the winner and sending it to clients
function startBattleRoll(battleId) {
  const battle = battlesStore.find(b => b.id === battleId);
  if (!battle || battle.status !== 1) return;
  
  battle.nonce++;
  const rollResult = calculateFairResult(battle.server_seed, battle.client_seed || 'default', battle.nonce);
  const safeRollResult = rollResult >= 1.0 ? 0.999999 : rollResult;
  
  // Get all players and calculate total
  const players = [];
  let totalValue = 0;
  
  for (let i = 1; i <= battle.players; i++) {
    if (battle[`player_${i}`]) {
      const player = { ...battle[`player_${i}`], position: i };
      players.push(player);
      totalValue += player.total;
    }
  }
  
  // Determine winner
  const winningValue = safeRollResult * totalValue;
  let currentValue = 0;
  let winner = players[0]; // Default to first player
  
  for (const player of players) {
    currentValue += player.total;
    if (winningValue <= currentValue) {
      winner = player;
      break;
    }
  }
  
  battle.winner = winner;
  battle.roll_result = safeRollResult;
  battle.winner_amount = totalValue;
  battle.roll_start_actual = Date.now(); // Exact roll start time

  // Emit detailed battle rolling event with all sync data
  broadcastToClients('battle:rolling', {
    ...battle,
    rollStartTime: battle.roll_start_actual,
    animationType: battle.players === 2 ? 'coinflip' : 'spinner'
  });
  
  // For coinflip battles, emit specific coinflip data
  if (battle.players === 2) {
    const isHeads = safeRollResult < 0.5;
    const ticketPosition = safeRollResult * 1000; // Full ticket position
    
    broadcastToClients('coinflip:result', {
      battleId: battle.id,
      result: safeRollResult,
      isHeads: isHeads,
      ticketPosition: ticketPosition,
      fullTicketData: {
        position: ticketPosition,
        percentage: safeRollResult * 100,
        isHeads: isHeads
      }
    });
  }
  
  console.log(`Starting ${battle.players === 2 ? 'coinflip' : 'spinner'} for battle: ${battleId} Winner: ${winner?.username} Roll: ${safeRollResult.toFixed(6)}`);
}

// Helper function to check if a battle is full and start it
function checkAndStartBattle(battle) {
  // Ensure this only runs once when the battle is full and waiting.
  if (battle && battle.status === 0 && battle.entries >= battle.players) {
    console.log(`[BATTLE START] Battle ${battle.id} is full. Starting countdown.`);
    battle.status = 1; // Start rolling
    battle.roll_start_time = Date.now(); // This is the start of the countdown

    // Emit 'battleStarting' to all clients to begin the countdown with precise timing
    broadcastToWebSocket('battle starting', {
      id: battle.id,
      status: battle.status,
      countdownStartTime: battle.roll_start_time,
      countdownDuration: 10000 // 10 seconds in milliseconds
    });

    // After a 10-second countdown, determine the winner and start the roll animation
    const rollTimer = setTimeout(() => {
      startBattleRoll(battle.id);
    }, 10000); // 10-second countdown
    global.battleTimers.set(`roll_${battle.id}`, rollTimer);

    // After the roll animation, complete the battle
    const completeTimer = setTimeout(() => { // Increased delay to allow animations to finish
      completeBattle(battle.id);
      // Clean up timers once the battle is fully complete
      global.battleTimers.delete(`roll_${battle.id}`);
      global.battleTimers.delete(`complete_${battle.id}`);
    }, 17000); // 10s countdown + 7s for animation/display
    global.battleTimers.set(`complete_${battle.id}`, completeTimer);
  }
}

// Enhanced battle completion with Random.org integration
async function completeBattleEnhanced(battleId) {
  const battle = battlesStore.find(b => b.id === battleId);
  if (!battle || !battle.winner) return;
  
  // Get Random.org seed for provably fair
  const randomResult = await randomOrg.generateRandomSeedWithRetry(battleId, 'battle');
  
  if (randomResult.success) {
    battle.random_seed = randomResult.randomSeed;
    battle.random_signature = randomResult.signature;
    battle.random_response = JSON.stringify(randomResult.fullResponse);
    battle.random_source = 'random.org';
  } else {
    battle.random_seed = randomOrg.generateFallbackSeed();
    battle.random_source = 'fallback';
  }
  
  const { winner, roll_result, total } = battle;
  battle.status = 2; // Completed
  battle.completed_at = Date.now();
  battle.winner_amount = total; // Total pot won

  // Check if bot won and transfer losing players' items to shop
  if (winner && winner.steamid && winner.steamid.startsWith('housebot_')) {
    transferLosingItemsToShop(battle, winner);
  }

  // Store replay data
  storeBattleReplay(battle);

  // Remove the battle from the active battles store
  const battleIndex = battlesStore.findIndex(b => b.id === battleId);
  if (battleIndex > -1) {
    battlesStore.splice(battleIndex, 1);
    console.log(`[INFO] Battle ${battleId} moved from active store to replays.`);
  }

  // Save battle history for all participants to database immediately
  for (let i = 1; i <= battle.players; i++) {
    const player = battle[`player_${i}`];
    if (player && player.steamid && !player.steamid.startsWith('housebot_')) {
      const won = battle.winner && battle.winner.steamid === player.steamid;
      
      // Set gamemode based on battle type
      let gamemode;
      if (battle.players === 2) {
        gamemode = Object.keys(battle)
          .filter(key => key.startsWith('player_') && battle[key])
          .map(key => {
            const p = battle[key];
            return p.avatar_url || p.avatar || '/static/img/heads.png';
          })
          .filter(avatar => avatar);
      } else {
        gamemode = Object.keys(battle)
          .filter(key => key.startsWith('player_') && battle[key])
          .map(key => {
            const p = battle[key];
            return p.avatar_url || p.avatar || '/static/img/heads.png';
          })
          .filter(avatar => avatar);
      }
      
      const historyEntry = {
        steamid: player.steamid,
        battle_id: battle.id,
        winner: battle.winner ? battle.winner.username : 'Unknown',
        amount: battle.total || 0,
        chance: battle.total > 0 ? Math.round((player.total / battle.total) * 100) : 0,
        gamemode: JSON.stringify(gamemode),
        won: won ? 1 : 0,
        userDeposit: player.total || 0,
        profit: won ? (battle.total - player.total) : -player.total,
        timestamp: Date.now()
      };
      
      // Save to database immediately
      try {
        const existing = db.prepare(`
          SELECT id FROM battle_history 
          WHERE steamid = ? AND battle_id = ?
        `).get(player.steamid, battle.id);
        
        if (!existing) {
          db.prepare(`
            INSERT INTO battle_history (
              steamid, battle_id, winner, amount, chance, gamemode, won, 
              userDeposit, profit, timestamp
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
          `).run(
            historyEntry.steamid,
            historyEntry.battle_id,
            historyEntry.winner,
            historyEntry.amount,
            historyEntry.chance,
            historyEntry.gamemode,
            historyEntry.won,
            historyEntry.userDeposit,
            historyEntry.profit,
            historyEntry.timestamp
          );
          
          console.log(`Battle history saved to DB for ${player.username} (${player.steamid})`);
        }
      } catch (error) {
        console.error('Error saving battle history to database:', error);
      }
    }
  }

  // Emit battle completion to all clients
  broadcastToClients('battle:completed', battle);

  console.log(`Battle ${battleId} completed. Winner: ${winner?.username}, Roll: ${roll_result.toFixed(4)}, Amount: $${(total/100).toFixed(2)}`);
}

// This function now finalizes the battle after the animation is over
function completeBattle(battleId) {
  completeBattleEnhanced(battleId);
  
  // Update database to mark battle as ended
  try {
    db.prepare(`
      UPDATE battles 
      SET is_open = 0, ended_at = CURRENT_TIMESTAMP 
      WHERE id = ?
    `).run(battleId);
    console.log(`Battle ${battleId} marked as ended in database`);
  } catch (error) {
    console.error('Error updating battle end state:', error);
  }
}





// Get battle replay specifically
app.get('/api/battle/:id/replay', (req, res) => {
  try {
    const battleId = Number(req.params.id);
    const replay = battleReplays.get(battleId);
    
    if (!replay) {
      return res.status(404).json({ error: 'Replay not found' });
    }
    
    return res.json({ data: replay });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// Verify battle result (provably fair)
app.post('/api/verify-battle', (req, res) => {
  try {
    const { battle_id } = req.body;
    const battle = battlesStore.find(b => b.id === Number(battle_id));
    
    if (!battle) {
      return res.status(404).json({ error: 'Battle not found' });
    }
    
    if (battle.status !== 2) {
      return res.status(400).json({ error: 'Battle not completed yet' });
    }
    
    // Recalculate result for verification
    const calculatedResult = calculateFairResult(battle.server_seed, battle.client_seed, battle.nonce);
    const isValid = Math.abs(calculatedResult - battle.roll_result) < 0.0001;
    
    return res.json({
      success: true,
      verification: {
        battle_id: battle.id,
        server_seed: battle.server_seed,
        client_seed: battle.client_seed,
        nonce: battle.nonce,
        calculated_result: calculatedResult,
        stored_result: battle.roll_result,
        is_valid: isValid
      }
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// Helper to get remaining countdown time
function getRemainingCountdown() {
  if (!currentJackpotGame.countdown_start_time) return currentJackpotGame.countdown_duration;
  return Math.ceil(Math.max(0, currentJackpotGame.countdown_duration - (Date.now() - currentJackpotGame.countdown_start_time) / 1000));
}

// Trade URL routes
function isValidSteamTradeURL(url) {
  const re = /^https:\/\/steamcommunity\.com\/tradeoffer\/new\/\?partner=\d+&token=[A-Za-z0-9_-]+$/i;
  return re.test(String(url || ''));
}

// Preferred route
app.post('/profile/tradeurl', ensureAuthenticated, (req, res) => {
  const { trade_url } = req.body;
  if (!isValidSteamTradeURL(trade_url)) {
    return res.status(400).json({ error: 'Invalid Steam trade URL.' });
  }
  try {
    db.prepare(`
      UPDATE users SET trade_url = @trade_url, updated_at = CURRENT_TIMESTAMP
      WHERE steamid = @steamid
    `).run({ trade_url, steamid: req.user.id });
    return res.json({ success: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// Back-compat alias
app.post("/api/trade_url", ensureAuthenticated, (req, res) => {
  const { trade_url } = req.body;
  if (!isValidSteamTradeURL(trade_url)) {
    return res.status(400).json({ error: 'Invalid Steam trade URL.' });
  }
  try {
    db.prepare(`
      UPDATE users SET trade_url = @trade_url, updated_at = CURRENT_TIMESTAMP
      WHERE steamid = @steamid
    `).run({ trade_url, steamid: req.user.id });
    return res.json({ success: "Trade URL saved successfully!" });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// User settings endpoints
app.get('/api/user/settings', ensureAuthenticated, (req, res) => {
  try {
    const user = db.prepare('SELECT double_down_enabled FROM users WHERE steamid = ?').get(req.user.id);
    return res.json({ 
      doubleDown: user?.double_down_enabled === 1,
      verified: true // Stub for now
    });
  } catch (e) {
    return res.json({ doubleDown: false, verified: false });
  }
});

app.post('/api/user/settings', ensureAuthenticated, (req, res) => {
  try {
    const { doubleDown } = req.body;
    db.prepare(`
      UPDATE users SET double_down_enabled = @enabled, updated_at = CURRENT_TIMESTAMP
      WHERE steamid = @steamid
    `).run({ enabled: doubleDown ? 1 : 0, steamid: req.user.id });
    return res.json({ success: true });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

app.post('/api/user/verify', ensureAuthenticated, (req, res) => {
  // Stub verification - in production, check Steam API for Rust ownership
  return res.json({ success: true, message: 'Account verified successfully!' });
});

function resetJackpotGame() {
  // Clear previous countdown timer if it exists
  if (currentJackpotGame.countdown_timer) {
    clearInterval(currentJackpotGame.countdown_timer);
  }

  const serverSeed = generateServerSeed();
  currentJackpotGame.id = `jackpot_${Date.now()}`;
  currentJackpotGame.status = 'waiting';
  currentJackpotGame.deposits = [];
  currentJackpotGame.total_tickets = 0;
  currentJackpotGame.winner = null;
  currentJackpotGame.server_seed = serverSeed;
  currentJackpotGame.server_seed_hash = crypto.createHash('sha256').update(serverSeed).digest('hex');
  currentJackpotGame.client_seed = null; // Reset client seed for the new round
  currentJackpotGame.nonce = 0;
  currentJackpotGame.roll_result = null;
  currentJackpotGame.countdown_timer = null;
  currentJackpotGame.countdown_duration = 10; // 10 seconds
  currentJackpotGame.countdown_start_time = null;

  // Broadcast the reset state
  broadcastToClients('update jackpot', {
    id: currentJackpotGame.id,
    server_seed_hash: currentJackpotGame.server_seed_hash
  });
  console.log(`[JACKPOT] New round ${currentJackpotGame.id} started.`);
}

function startJackpotCountdown() {
  if (currentJackpotGame.status !== 'waiting') return;

  currentJackpotGame.status = 'counting';
  currentJackpotGame.countdown_start_time = Date.now();
  console.log('[JACKPOT] Countdown started.');

  currentJackpotGame.countdown_timer = setInterval(() => {
    const elapsed = (Date.now() - currentJackpotGame.countdown_start_time) / 1000;
    const remaining = Math.max(0, currentJackpotGame.countdown_duration - elapsed);

    broadcastToClients('jackpot_timer', { timeLeft: getRemainingCountdown() });

    if (remaining <= 0) {
      clearInterval(currentJackpotGame.countdown_timer);
      rollJackpot();
    }
  }, 1000);
}
async function handleDeposit(req, res, forced_game_type = null) {
  let { item_ids, game_type, players, seat, items } = req.body; // Added items
  const effective_game_type = forced_game_type || game_type;

  // If items are not provided, but item_ids are, create mock items for testing
  if ((!items || items.length === 0) && item_ids && item_ids.length > 0) {
    items = item_ids.map((id, index) => ({
      id: id,
      name: `Test Item ${index + 1}`,
      price: Math.floor(Math.random() * 2000) + 100, // Random price in cents
      image: 'static/img/heads.png'
    }));
  }

  if (!items && (!Array.isArray(item_ids) || item_ids.length === 0)) {
    return res.status(400).json({ error: 'No items selected.' });
  }

  // Ensure item_ids are populated if only items are provided
  if (!item_ids && items && items.length > 0) {
    item_ids = items.map(item => item.id);
  }

  if (effective_game_type !== 'battle' && effective_game_type !== 'jackpot') {
    return res.status(400).json({ error: 'Invalid game_type.' });
  }

  // Validate user has a trade URL
  const user = db.prepare('SELECT trade_url FROM users WHERE steamid = ?').get(req.user.id);
  if (!user || !user.trade_url) {
    return res.status(400).json({ error: 'Please set your Steam trade URL in your profile first.' });
  }

  const info = db.prepare(`
    INSERT INTO deposits
      (steamid, game_type, players, seat, item_ids, status, created_at, updated_at)
    VALUES
      (@steamid, @game_type, @players, @seat, @item_ids, 'pending', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
  `).run({
    steamid: req.user.id,
    game_type: effective_game_type,
    players: players ? Number(players) : null,
    seat: seat ? Number(seat) : null,
    item_ids: JSON.stringify(item_ids),
  });

  // --- Jackpot Game State Update ---
  if (effective_game_type === 'jackpot') {
    // Prevent deposits if the game is not in a waiting or counting state
    if (currentJackpotGame.status !== 'waiting' && currentJackpotGame.status !== 'counting') {
      return res.status(400).json({ error: 'Jackpot round is not open for deposits.' });
    }

    // Set client seed from the first depositor
    if (currentJackpotGame.deposits.length === 0 && req.body.client_seed) {
      currentJackpotGame.client_seed = req.body.client_seed;
    }

    const depositValue = items.reduce((sum, item) => sum + item.price, 0);

    const newDeposit = {
      steamid: req.user.id,
      name: req.user.displayName,
      avatar: `https://avatars.steamstatic.com/${req.user._json.avatarhash}_medium.jpg`,
      amount: depositValue,
      items: items,
      created_at: Date.now()
    };

    // Start countdown on first deposit
    const wasWaiting = currentJackpotGame.status === 'waiting';

    currentJackpotGame.deposits.push(newDeposit);
    currentJackpotGame.total_tickets += depositValue;
    
    // Broadcast the updated jackpot state to all clients
    broadcastToClients('jackpot_update', {
      id: currentJackpotGame.id,
      server_seed_hash: currentJackpotGame.server_seed_hash,
      deposits: currentJackpotGame.deposits,
      total_tickets: currentJackpotGame.total_tickets,
      status: currentJackpotGame.status,
      countdown: getRemainingCountdown()
    });

    if (wasWaiting && currentJackpotGame.deposits.length > 0) {
      startJackpotCountdown();
    }
  }
  // --- End Jackpot Game State Update ---

  // TODO: Stub: simulate sending to bot. In production, call your bot service.
  // Example: enqueue job or HTTP call to bot, then update status to 'sent'.
  return res.json({ success: true, deposit_id: info.lastInsertRowid, status: 'pending' });
}

function rollJackpot() {
  if (currentJackpotGame.status !== 'counting' || currentJackpotGame.deposits.length === 0) {
    console.log('[JACKPOT] Roll canceled: not in counting state or no deposits.');
    resetJackpotGame();
    return;
  }

  currentJackpotGame.status = 'rolling';
  currentJackpotGame.nonce++;
  // Use a default client seed if none was provided (e.g., if first deposit didn't send one)
  const clientSeed = currentJackpotGame.client_seed || 'default_client_seed_for_safety';
  if (!currentJackpotGame.client_seed) {
    console.warn(`[JACKPOT] No client seed provided for round ${currentJackpotGame.id}. Using default.`);
  }
  const rollResult = calculateFairResult(currentJackpotGame.server_seed, clientSeed, currentJackpotGame.nonce);
  currentJackpotGame.roll_result = rollResult;

  const winningTicket = Math.floor(rollResult * currentJackpotGame.total_tickets);
  let currentTicket = 0;
  let winner = null;

  // Create a map of unique players and their total values
  const players = new Map();
  currentJackpotGame.deposits.forEach(dep => {
    const player = players.get(dep.steamid) || { steamid: dep.steamid, name: dep.name, avatar: dep.avatar, amount: 0 };
    player.amount += dep.amount;
    players.set(dep.steamid, player);
  });

  for (const player of players.values()) {
    currentTicket += player.amount;
    if (winningTicket < currentTicket) {
      winner = player;
      break;
    }
  }

  currentJackpotGame.winner = winner;
  console.log(`[JACKPOT] Rolling. Winner will be: ${winner?.name}`);

  // Send all necessary info for the client to animate and verify
  broadcastToClients('jackpot_spin', {
    ...currentJackpotGame,
    client_seed: clientSeed // Ensure client has the seed used for the roll
  });

  // After animation, finalize the round
  setTimeout(() => {
    console.log(`[JACKPOT] Winner is ${winner?.name}. Round finished.`);
    // The 'jackpot_winner' event is now the single source of truth for the roll.
    // We just reset the game after a delay for the client animations to finish.
    resetJackpotGame();
  }, 8000); // 8-second delay (7s spin + 1s celebration)
}

// Generic deposit endpoint for both battle and jackpot
app.post('/api/deposit', ensureAuthenticated, (req, res) => {
  return handleDeposit(req, res);
});

// Get current jackpot state
app.get('/api/jackpot/current', (req, res) => {
  try {
    const safeJackpot = {
      id: currentJackpotGame.id,
      status: currentJackpotGame.status,
      deposits: currentJackpotGame.deposits,
      total_tickets: currentJackpotGame.total_tickets,
      countdown: getRemainingCountdown(),
      server_seed_hash: currentJackpotGame.server_seed_hash,
      winner: currentJackpotGame.winner
    };
    
    return res.json({ success: true, jackpot: safeJackpot });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// Get jackpot history
app.get('/api/jackpot/history', (req, res) => {
  try {
    // In a real app, this would come from database
    // For now, return empty array
    return res.json({ success: true, history: [] });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// Back-compat alias for old jackpot deposit URL from the client
app.post('/api/jackpot/deposit', ensureAuthenticated, (req, res) => {
  // This route is now an alias for the main deposit handler,
  // but it forces the game_type to 'jackpot'.
  // The `ensureAuthenticated` middleware protects this route.
  return handleDeposit(req, res, 'jackpot');
});

// Webhook for bot status updates (stub)
app.post('/api/deposit/webhook', (req, res) => {
  const webhookSecret = process.env.DEPOSIT_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return res.status(503).json({ error: 'Webhook is disabled. Set DEPOSIT_WEBHOOK_SECRET.' });
  }

  const providedSecret = req.get('x-webhook-secret');
  if (!providedSecret || providedSecret !== webhookSecret) {
    return res.status(401).json({ error: 'Invalid webhook secret' });
  }

  const { deposit_id, status, bot_offer_id } = req.body || {};
  if (!deposit_id || !status) return res.status(400).json({ error: 'Missing deposit_id or status' });

  db.prepare(`
    UPDATE deposits
      SET status = @status,
          bot_offer_id = COALESCE(@bot_offer_id, bot_offer_id),
          updated_at = CURRENT_TIMESTAMP
    WHERE id = @deposit_id
  `).run({ deposit_id, status, bot_offer_id });

  // TODO: If status === 'confirmed', mutate game state in DB

  return res.json({ ok: true });
});

// --- Enhanced Steam Integration ---
// Simple in-memory rate limiter for Steam inventory endpoint
const inventoryRateLimit = new Map();
const INVENTORY_RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const INVENTORY_RATE_LIMIT_MAX = 2; // max 2 requests per user per minute

app.get("/api/steam/inventory", async (req, res) => {
  const appid = Number(req.query.appid || 252490);
  const contextid = Number(req.query.contextid || 2);
  let steamid = String(req.query.steamid || (req.user && req.user.id) || "").trim();

  // Rate limiting by steamid
  if (steamid) {
    const now = Date.now();
    const entry = inventoryRateLimit.get(steamid) || { count: 0, reset: now + INVENTORY_RATE_LIMIT_WINDOW_MS };
    if (now > entry.reset) {
      entry.count = 0;
      entry.reset = now + INVENTORY_RATE_LIMIT_WINDOW_MS;
    }
    entry.count++;
    inventoryRateLimit.set(steamid, entry);
    if (entry.count > INVENTORY_RATE_LIMIT_MAX) {
      return res.status(429).json({
        success: false,
        error: "Rate limit exceeded. Please wait before trying again.",
        retry_after_seconds: Math.ceil((entry.reset - now) / 1000),
      });
    }
  }

  if (steamid === "BOT_STEAMID" && process.env.BOT_STEAM_ID) {
    steamid = process.env.BOT_STEAM_ID;
  }

  try {
    if (!isValidSteamId64(steamid)) {
      return res.status(400).json({
        success: false,
        error: "Invalid steamid. Expected a 17-digit SteamID64.",
      });
    }

    if (!Number.isInteger(appid) || appid <= 0 || !Number.isInteger(contextid) || contextid < 0) {
      return res.status(400).json({
        success: false,
        error: "Invalid appid/contextid.",
      });
    }

    const inventory = await fetchRustInventoryWithPrices({
      steamId: steamid,
      appId: appid,
      contextId: contextid,
      currency: Number(req.query.currency || 1),
      includeUntradable: req.query.include_untradable === 'true',
      includeUnmarketable: req.query.include_unmarketable === 'true',
    });

    const enhancedItems = inventory.items.map((item) => ({
      id: item.assetid,
      classid: item.classid,
      instanceid: item.instanceid,
      amount: item.amount,
      name: item.name,
      market_hash_name: item.market_hash_name,
      type: item.type,
      rarity: item.rarity,
      image: item.image,
      tradable: item.tradable,
      marketable: item.marketable,
      price: item.price_cents ?? 0,
    }));

    return res.json({
      success: true,
      data: {
        ...(inventory.raw || {}),
        steamid,
        appid,
        contextid,
        enhanced_items: enhancedItems,
      },
    });
  } catch (e) {
    const upstreamStatus = Number(e && e.statusCode) || 0;
    if ([400, 403, 404].includes(upstreamStatus)) {
      console.warn(
        `[steam-inventory] Upstream unavailable status=${upstreamStatus} steamid=${steamid} appid=${appid} contextid=${contextid}`
      );
      return res.status(200).json({
        success: true,
        data: {
          steamid,
          appid,
          contextid,
          enhanced_items: [],
          unavailable_reason: "Upstream Steam inventory request failed",
          upstream_status: upstreamStatus,
        },
      });
    }

    console.error("Steam inventory endpoint error:", {
      message: e.message,
      statusCode: e.statusCode,
      url: e.url,
      bodyPreview: e.bodyPreview,
    });
    return res.status(502).json({ success: false, error: "Failed to fetch inventory", details: e.message });
  }
});

// Get Steam user profile
app.get('/api/steam/profile/:steamid', async (req, res) => {
  try {
    const apiKey = process.env.STEAM_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'Missing STEAM_API_KEY' });
    
    const steamid = req.params.steamid;
       const url = `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v0002/?key=${apiKey}&steamids=${steamid}`;
    
    const useNodeFetch = typeof fetch === 'function';
    
    if (useNodeFetch) {
      const r = await fetch(url);
      if (!r.ok) return res.status(r.status).json({ error: `Steam API responded ${r.status}` });
      const data = await r.json();
      return res.json({ data: data.response?.players?.[0] || null });
    }
    
    https.get(url, (r) => {
      let body = '';
      r.on('data', (chunk) => (body += chunk));
      r.on('end', () => {
        try {
          const data = JSON.parse(body);
          return res.json({ data: data.response?.players?.[0] || null });
        } catch (e) {
          return res.status(502).json({ error: 'Invalid response from Steam API' });
        }
      });
    }).on('error', (err) => {
      return res.status(502).json({ error: err.message });
    });
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
});

// Mock data for testing with creator info
app.get('/api/mock/battle-data', (req, res) => {
  const mockBattle = {
    id: 1001,
    players: 4,
    total: 2500,
    entries: 4,
    status: 2, // Completed for replay testing
    is_doubledown: false,
    created_at: Date.now() - 300000, // 5 minutes ago
    completed_at: Date.now() - 60000, // 1 minute ago
    server_seed_hash: 'a1b2c3d4e5f6...',
    client_seed: 'user_generated_seed_123',
    nonce: 1,
    roll_result: 0.7234,
    winner_amount: 2500,
    creator: {
      steamid: '76561198000000001',
      username: 'BattleCreator',
      avatar: 'fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb',
      avatar_url: 'https://avatars.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_medium.jpg'
    },
    winner: {
      steamid: '76561198000000003',
      username: 'WinnerPlayer',
      avatar: 'c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2',
      avatar_url: 'https://avatars.steamstatic.com/c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2_medium.jpg',
      seat: 3
    },
    player_1: {
      steamid: '76561198000000001',
      username: 'BattleCreator',
      avatar: 'fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb',
      avatar_url: 'https://avatars.steamstatic.com/fef49e7fa7e1997310d705b2a6158ff8dc1cdfeb_medium.jpg',
      items: [
        { id: '1', name: 'AK-47', price: 500, image: 'https://community.cloudflare.steamstatic.com/economy/image/class/252490/1' },
        { id: '2', name: 'Metal Facemask', price: 300, image: 'https://community.cloudflare.steamstatic.com/economy/image/class/252490/2' }
      ],
      total: 800,
      seat: 1
    },
    player_2: {
      steamid: '76561198000000002',
      username: 'Player2',
      avatar: 'b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1',
      avatar_url: 'https://avatars.steamstatic.com/b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1_medium.jpg',
      items: [
        { id: '3', name: 'Thompson', price: 400, image: 'https://community.cloudflare.steamstatic.com/economy/image/class/252490/3' }
      ],
      total: 400,
      seat: 2
    },
    player_3: {
      steamid: '76561198000000003',
      username: 'WinnerPlayer',
      avatar: 'c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2',
      avatar_url: 'https://avatars.steamstatic.com/c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2_medium.jpg',
      items: [
        { id: '4', name: 'Road Sign Jacket', price: 600, image: 'https://community.cloudflare.steamstatic.com/economy/image/class/252490/4' }
      ],
      total: 600,
      seat: 3
    },
    player_4: {
      steamid: '76561198000000004',
      username: 'Player4',
      avatar: 'd4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3',
      avatar_url: 'https://avatars.steamstatic.com/d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3_medium.jpg',
      items: [
        { id: '5', name: 'Hazmat Suit', price: 700, image: 'https://community.cloudflare.steamstatic.com/economy/image/class/252490/5' }
      ],
      total: 700,
      seat: 4
    }
  };
  
  res.json({ data: mockBattle });
});

// --- Battle History API Endpoints ---

// Get user's battle history
app.get('/api/user/battle-history', ensureAuthenticated, (req, res) => {
  try {
    const history = db.prepare(`
      SELECT * FROM battle_history 
      WHERE steamid = ? 
      ORDER BY timestamp DESC 
      LIMIT 50
    `).all(req.user.id);
    
    res.json({ success: true, history });
  } catch (e) {
    console.error('Battle history error:', e);
    res.json({ success: false, history: [] });
  }
});

// Save battle history entry
app.post('/api/user/save-history', ensureAuthenticated, (req, res) => {
  try {
    const { battleData, forceRefresh } = req.body;
    
    // Add seat columns if they don't exist
    try {
      db.exec(`ALTER TABLE battle_history ADD COLUMN userSeat INTEGER DEFAULT 1;`);
    } catch (e) {}
    try {
      db.exec(`ALTER TABLE battle_history ADD COLUMN battlePlayers INTEGER DEFAULT 2;`);
    } catch (e) {}
    
    // Check if entry already exists to prevent duplicates
    const existing = db.prepare(`
      SELECT id FROM battle_history 
      WHERE steamid = ? AND battle_id = ?
    `).get(req.user.id, battleData.id);
    
    if (existing) {
      console.log(`Battle history entry already exists for user ${req.user.id}, battle ${battleData.id}`);
      return res.json({ success: true, message: 'Entry already exists' });
    }
    
    // Insert new battle history entry with seat information
    const result = db.prepare(`
      INSERT INTO battle_history (
        steamid, battle_id, winner, amount, chance, gamemode, won, 
        userDeposit, profit, timestamp, userSeat, battlePlayers
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      req.user.id,
      battleData.id,
      battleData.winner,
      battleData.amount,
      battleData.chance,
      JSON.stringify(battleData.gamemode),
      battleData.won ? 1 : 0,
      battleData.userDeposit,
      battleData.profit,
      battleData.timestamp || Date.now(),
      parseInt(battleData.userSeat) || 1,
      parseInt(battleData.battlePlayers) || 2
    );
    
    console.log(`Battle history saved for user ${req.user.displayName} (${req.user.id}), battle ${battleData.id}, seat ${battleData.userSeat}`);
    
    // Emit real-time update to all user's connected sessions
    if (forceRefresh) {
      broadcastToWebSocket('battle history update', {
        userId: req.user.id,
        battleId: battleData.id,
        historyEntry: battleData
      });
    }
    
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (e) {
    console.error('Save history error:', e);
    res.status(500).json({ success: false, error: e.message });
  }
});

// --- Admin System ---
const ADMIN_STEAMIDS = [
  ...(process.env.ADMIN_STEAMIDS || "")
    .split(",")
    .map((id) => id.trim())
    .filter(Boolean),
  ...(process.env.ADMIN_STEAMID ? [process.env.ADMIN_STEAMID.trim()] : []),
];

if (ADMIN_STEAMIDS.length === 0) {
  console.warn("[WARN] No admin Steam IDs configured. Admin routes will be inaccessible.");
}

// Admin console commands
const adminCommands = {
  restart: () => {
    console.log('🔄 Restarting server...');
    process.exit(0);
  },
  
  shutdown: () => {
    console.log('🛑 Shutting down server...');
    process.exit(0);
  },
  
  status: () => {
    const uptime = process.uptime();
    const memory = process.memoryUsage();
    console.log(`📊 Server Status:`);
    console.log(`   Uptime: ${Math.floor(uptime/3600)}h ${Math.floor((uptime%3600)/60)}m`);
    console.log(`   Memory: ${(memory.heapUsed/1024/1024).toFixed(2)}MB`);
    const activeBattles = db.prepare('SELECT COUNT(*) as count FROM battles WHERE status IN (0, 1)').get().count;
    console.log(`   Active battles: ${activeBattles}`);
  },
  
  'clear battles': () => {
    const cleared = clearAllBattles();
    console.log(`✅ Cleared ${cleared} battles`);
    broadcastToWebSocket('new game', { data: [] });
  },
  
  'clear jackpot': () => {
    resetJackpotGame();
    console.log('✅ Jackpot reset');
  },
  
  logs: () => {
    console.log('📋 Recent server activity logged above');
  },
  
  'db check': () => {
    try {
      const result = db.prepare('SELECT COUNT(*) as count FROM users').get();
      console.log(`✅ Database OK - ${result.count} users`);
    } catch (e) {
      console.log(`❌ Database error: ${e.message}`);
    }
  }
};

// Ban/Mute functions
function banUser(username, reason = 'No reason provided') {
  const user = db.prepare('SELECT steamid, display_name FROM users WHERE display_name LIKE ?').get(`%${username}%`);
  if (!user) {
    console.log(`❌ User '${username}' not found`);
    return false;
  }
  
  db.prepare('UPDATE users SET banned = 1 WHERE steamid = ?').run(user.steamid);
  db.prepare(`
    INSERT OR REPLACE INTO user_bans (steamid, banned, ban_reason, banned_at, banned_by)
    VALUES (?, 1, ?, CURRENT_TIMESTAMP, 'console')
  `).run(user.steamid, reason);
  
  console.log(`🚫 Banned ${user.display_name} (${user.steamid}) - Reason: ${reason}`);
  return true;
}

function unbanUser(username) {
  const user = db.prepare('SELECT steamid, display_name FROM users WHERE display_name LIKE ?').get(`%${username}%`);
  if (!user) {
    console.log(`❌ User '${username}' not found`);
    return false;
  }
  
  db.prepare('UPDATE users SET banned = 0 WHERE steamid = ?').run(user.steamid);
  db.prepare('UPDATE user_bans SET banned = 0 WHERE steamid = ?').run(user.steamid);
  
  console.log(`✅ Unbanned ${user.display_name} (${user.steamid})`);
  return true;
}

function muteUser(username, reason = 'No reason provided') {
  const user = db.prepare('SELECT steamid, display_name FROM users WHERE display_name LIKE ?').get(`%${username}%`);
  if (!user) {
    console.log(`❌ User '${username}' not found`);
    return false;
  }
  
  db.prepare('UPDATE users SET muted = 1 WHERE steamid = ?').run(user.steamid);
  db.prepare(`
    INSERT OR REPLACE INTO user_bans (steamid, muted, mute_reason, muted_at, muted_by)
    VALUES (?, 1, ?, CURRENT_TIMESTAMP, 'console')
  `).run(user.steamid, reason);
  
  console.log(`🔇 Muted ${user.display_name} (${user.steamid}) - Reason: ${reason}`);
  return true;
}

function unmuteUser(username) {
  const user = db.prepare('SELECT steamid, display_name FROM users WHERE display_name LIKE ?').get(`%${username}%`);
  if (!user) {
    console.log(`❌ User '${username}' not found`);
    return false;
  }
  
  db.prepare('UPDATE users SET muted = 0 WHERE steamid = ?').run(user.steamid);
  db.prepare('UPDATE user_bans SET muted = 0 WHERE steamid = ?').run(user.steamid);
  
  console.log(`🔊 Unmuted ${user.display_name} (${user.steamid})`);
  return true;
}

// Process admin commands from console
process.stdin.on('data', (data) => {
  const input = data.toString().trim();
  const [command, ...args] = input.split(' ');
  
  if (adminCommands[input]) {
    adminCommands[input]();
  } else if (command === 'balance' && args.length >= 2) {
    const [user, amount] = args;
    const cents = Math.round(parseFloat(amount) * 100);
    addBalanceByUsername(user, cents);
  } else if (command === 'ban' && args[0]) {
    const [user, ...reasonParts] = args;
    const reason = reasonParts.join(' ') || 'No reason provided';
    banUser(user, reason);
  } else if (command === 'unban' && args[0]) {
    unbanUser(args[0]);
  } else if (command === 'mute' && args[0]) {
    const [user, ...reasonParts] = args;
    const reason = reasonParts.join(' ') || 'No reason provided';
    muteUser(user, reason);
  } else if (command === 'unmute' && args[0]) {
    unmuteUser(args[0]);
  } else if (input.startsWith('coinflip force')) {
    console.log(`🎲 Force coinflip not implemented yet`);
  } else if (input !== '') {
    console.log(`❓ Unknown command: ${input}`);
    console.log('Available commands: restart, shutdown, status, clear battles, clear jackpot, balance <user> <amount>, ban <user> [reason], unban <user>, mute <user> [reason], unmute <user>, logs, db check');
  }
});

function isAdmin(steamid) {
  return ADMIN_STEAMIDS.includes(steamid);
}

// Console commands for adding balance by username
function addBalanceByUsername(username, amount) {
  const user = db.prepare('SELECT steamid, display_name, balance FROM users WHERE display_name LIKE ?').get(`%${username}%`);
  if (!user) {
    console.log(`❌ User '${username}' not found`);
    return false;
  }
  
  const newBalance = addBalance(user.steamid, amount);
  if (newBalance !== null) {
    console.log(`✅ Added $${(amount/100).toFixed(2)} to ${user.display_name} (${user.steamid})`);
    console.log(`   New balance: $${(newBalance/100).toFixed(2)}`);
    return true;
  }
  return false;
}

// Console helper functions
global.addMoney = (username, dollars) => {
  const cents = Math.round(dollars * 100);
  return addBalanceByUsername(username, cents);
};

global.setMoney = (username, dollars) => {
  const cents = Math.round(dollars * 100);
  const user = db.prepare('SELECT steamid, display_name FROM users WHERE display_name LIKE ?').get(`%${username}%`);
  if (!user) {
    console.log(`❌ User '${username}' not found`);
    return false;
  }
  
  const newBalance = setBalance(user.steamid, cents);
  if (newBalance !== null) {
    console.log(`✅ Set balance for ${user.display_name} to $${(cents/100).toFixed(2)}`);
    return true;
  }
  return false;
};

global.listUsers = () => {
  const users = db.prepare('SELECT steamid, display_name, balance FROM users ORDER BY display_name').all();
  console.log('\n📋 All Users:');
  users.forEach(user => {
    console.log(`   ${user.display_name} - $${((user.balance || 0)/100).toFixed(2)} (${user.steamid})`);
  });
  console.log(`\nTotal users: ${users.length}`);
};

global.findUser = (username) => {
  const users = db.prepare('SELECT steamid, display_name, balance FROM users WHERE display_name LIKE ?').all(`%${username}%`);
  if (users.length === 0) {
    console.log(`❌ No users found matching '${username}'`);
    return;
  }
  
  console.log(`\n🔍 Found ${users.length} user(s) matching '${username}':`);
  users.forEach(user => {
    console.log(`   ${user.display_name} - $${((user.balance || 0)/100).toFixed(2)} (${user.steamid})`);
  });
};

// Test bot win functionality
global.testBotWin = () => {
  console.log('🤖 Testing bot win functionality...');
  
  // Create a mock battle with bot winner
  const mockBattle = {
    id: 9999,
    players: 2,
    player_1: {
      steamid: 'test_user_123',
      username: 'TestPlayer',
      items: [
        { name: 'AK-47 Test', price: 2500, image: '/static/img/heads.png' },
        { name: 'Metal Facemask Test', price: 450, image: '/static/img/heads.png' }
      ]
    },
    player_2: {
      steamid: 'housebot_raid_test',
      username: 'Raid',
      items: [
        { name: 'Bot Item', price: 3000, image: '/static/img/heads.png' }
      ]
    }
  };
  
  const botWinner = {
    steamid: 'housebot_raid_test',
    username: 'Raid'
  };
  
  transferLosingItemsToShop(mockBattle, botWinner);
  console.log('✅ Test completed! Check the shop for new items.');
};

global.listShopItems = () => {
  // Show both shop_items and real inventory items
  const shopItems = db.prepare('SELECT * FROM shop_items ORDER BY created_at DESC').all();
  const inventoryItems = db.prepare('SELECT * FROM items WHERE available = 1 ORDER BY price DESC').all();
  
  console.log('\n🛒 Shop Items (Battle Wins):');
  if (shopItems.length === 0) {
    console.log('   No battle win items in shop');
  } else {
    shopItems.forEach(item => {
      console.log(`   ${item.name} - $${(item.price/100).toFixed(2)} (Stock: ${item.stock}) [${item.source}] ${item.original_owner ? `from ${item.original_owner}` : ''}`);
    });
  }
  
  console.log('\n🤖 Bot Inventory Items:');
  if (inventoryItems.length === 0) {
    console.log('   No bot inventory items available');
  } else {
    inventoryItems.forEach(item => {
      console.log(`   ${item.name} - $${(item.price/100).toFixed(2)} [${item.rarity}] ${item.steam_assetid ? `(${item.steam_assetid})` : ''}`);
    });
  }
  
  console.log(`\nTotal: ${shopItems.length} battle wins + ${inventoryItems.length} bot items = ${shopItems.length + inventoryItems.length} items`);
};

global.syncInventory = async () => {
  try {
    await inventorySync.syncInventory();
    const stats = await inventorySync.getShopStats();
    console.log('\n📊 Sync Stats:');
    console.log(`   Available items: ${stats.availableItems}`);
    console.log(`   Total value: $${(stats.totalValue/100).toFixed(2)}`);
    console.log(`   Average price: $${(stats.averagePrice/100).toFixed(2)}`);
  } catch (error) {
    console.error('Sync failed:', error);
  }
};

global.getInventoryStats = async () => {
  const stats = await inventorySync.getShopStats();
  console.log('\n📊 Inventory Stats:');
  console.log(`   Total items: ${stats.totalItems}`);
  console.log(`   Available items: ${stats.availableItems}`);
  console.log(`   Total value: $${(stats.totalValue/100).toFixed(2)}`);
  console.log(`   Average price: $${(stats.averagePrice/100).toFixed(2)}`);
  console.log(`   Sync running: ${inventorySync.isRunning}`);
  console.log(`   Bot Steam ID: ${process.env.BOT_STEAM_ID || 'Not configured'}`);
};

global.listBanned = () => {
  const banned = db.prepare('SELECT u.display_name, u.steamid, b.ban_reason, b.banned_at FROM users u JOIN user_bans b ON u.steamid = b.steamid WHERE u.banned = 1').all();
  console.log('\n🚫 Banned Users:');
  if (banned.length === 0) {
    console.log('   No banned users');
  } else {
    banned.forEach(user => {
      console.log(`   ${user.display_name} - ${user.ban_reason} (${user.banned_at})`);
    });
  }
};

global.listMuted = () => {
  const muted = db.prepare('SELECT u.display_name, u.steamid, b.mute_reason, b.muted_at FROM users u JOIN user_bans b ON u.steamid = b.steamid WHERE u.muted = 1').all();
  console.log('\n🔇 Muted Users:');
  if (muted.length === 0) {
    console.log('   No muted users');
  } else {
    muted.forEach(user => {
      console.log(`   ${user.display_name} - ${user.mute_reason} (${user.muted_at})`);
    });
  }
};

// --- Shop API Endpoints ---

// Purchase items from shop
app.post('/api/shop/purchase', ensureAuthenticated, (req, res) => {
  try {
    const { items } = req.body;
    
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, error: 'No items provided' });
    }

    const normalizedItems = items.map((item) => ({
      id: Number(item.id),
      quantity: Math.max(1, Number(item.quantity) || 1),
      name: item.name,
    }));

    if (normalizedItems.some((item) => !Number.isInteger(item.id) || item.id <= 0)) {
      return res.status(400).json({ success: false, error: 'Invalid item id in request' });
    }
    
    // Get current user balance
    const user = db.prepare('SELECT balance FROM users WHERE steamid = ?').get(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    const currentBalance = user.balance || 0;

    // Process each item purchase
    const purchasedItems = [];
    let authoritativeTotal = 0;
    for (const item of normalizedItems) {
      const dbItem = db.prepare('SELECT * FROM shop_items WHERE id = ? AND stock > 0').get(item.id);
      if (dbItem) {
        if (dbItem.stock < item.quantity) {
          return res.status(400).json({ success: false, error: `Item ${dbItem.name} is out of stock` });
        }

        authoritativeTotal += dbItem.price * item.quantity;
        purchasedItems.push({
          ...item,
          name: dbItem.name,
          price: dbItem.price,
          source: 'bot_win',
          originalOwner: dbItem.original_owner,
          battleId: dbItem.battle_id,
          _type: 'shop_item',
        });
      } else {
        const inventoryItem = db.prepare('SELECT * FROM items WHERE id = ? AND available = 1').get(item.id);
        if (!inventoryItem) {
          return res.status(400).json({ success: false, error: `Item ${item.name || item.id} is unavailable` });
        }

        authoritativeTotal += inventoryItem.price * item.quantity;
        purchasedItems.push({
          ...item,
          name: inventoryItem.name,
          price: inventoryItem.price,
          source: 'bot_inventory',
          _type: 'inventory_item',
        });
      }
    }

    // Check if user has sufficient balance
    if (currentBalance < authoritativeTotal) {
      return res.status(400).json({ success: false, error: 'Insufficient balance' });
    }

    for (const item of purchasedItems) {
      if (item._type === 'shop_item') {
        const dbItem = db.prepare('SELECT * FROM shop_items WHERE id = ? AND stock > 0').get(item.id);
        if (!dbItem) {
          return res.status(400).json({ success: false, error: `Item ${item.name} is out of stock` });
        }

        const newStock = Math.max(0, dbItem.stock - item.quantity);
        db.prepare('UPDATE shop_items SET stock = ? WHERE id = ?').run(newStock, item.id);
      } else {
        db.prepare('UPDATE items SET available = 0, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
          .run(item.id);
        db.prepare(`
          INSERT INTO user_inventory (steamid, item_id, quantity)
          VALUES (?, ?, ?)
          ON CONFLICT(steamid, item_id) DO UPDATE SET quantity = quantity + excluded.quantity
        `).run(req.user.id, item.id, item.quantity);
      }
    }
    
    // Deduct balance
    const newBalance = currentBalance - authoritativeTotal;
    db.prepare(`
      UPDATE users SET balance = ?, updated_at = CURRENT_TIMESTAMP
      WHERE steamid = ?
    `).run(newBalance, req.user.id);
    
    // Log the purchase
    console.log(`[SHOP] ${req.user.displayName} purchased ${items.length} items for $${(authoritativeTotal / 100).toFixed(2)}`);
    
    // Emit shop update to refresh stock for other clients
    broadcastToClients('shop:update', { purchasedItems: items });
    
    return res.json({ 
      success: true, 
      message: 'Purchase successful!',
      newBalance: newBalance,
      chargedTotal: authoritativeTotal,
      items: purchasedItems.map(({ _type, ...item }) => item)
    });
  } catch (e) {
    console.error('Shop purchase error:', e);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Quick balance add (remove in production)
app.post('/api/quick-balance', ensureDebugAccess, (req, res) => {
  try {
    const { username, amount } = req.body;
    const parsedAmount = Number(amount);

    if (!username || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Missing username or amount' });
    }
    
    const user = db.prepare('SELECT steamid FROM users WHERE display_name LIKE ?').get(`%${username}%`);
    if (!user) {
      return res.status(404).json({ success: false, error: `User '${username}' not found` });
    }
    
    const result = addBalance(user.steamid, parsedAmount);
    if (result !== null) {
      return res.json({ success: true, newBalance: result, message: `Added $${(parsedAmount / 100).toFixed(2)} to ${username}` });
    } else {
      return res.status(404).json({ success: false, error: 'Failed to add balance' });
    }
  } catch (e) {
    console.error('Quick balance error:', e);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Add balance to user (admin function)
app.post('/api/admin/add-balance', ensureAuthenticated, (req, res) => {
  try {
    // Check if user is admin
    if (!isAdmin(req.user.id)) {
      return res.status(403).json({ success: false, error: 'Admin access required' });
    }
    
    const { steamid, amount, username } = req.body;
    const parsedAmount = Number(amount);

    if (!Number.isFinite(parsedAmount) || parsedAmount <= 0) {
      return res.status(400).json({ success: false, error: 'Missing amount' });
    }
    
    let targetSteamid = steamid;
    
    // If username provided instead of steamid, find the user
    if (!steamid && username) {
      const user = db.prepare('SELECT steamid FROM users WHERE display_name LIKE ?').get(`%${username}%`);
      if (!user) {
        return res.status(404).json({ success: false, error: `User '${username}' not found` });
      }
      targetSteamid = user.steamid;
    }
    
    if (!targetSteamid) {
      return res.status(400).json({ success: false, error: 'Missing steamid or username' });
    }
    
    const result = addBalance(targetSteamid, parsedAmount);
    if (result !== null) {
      return res.json({ success: true, newBalance: result });
    } else {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
  } catch (e) {
    console.error('Add balance error:', e);
    return res.status(500).json({ success: false, error: 'Internal server error' });
  }
});

// Admin panel access check
app.get('/admin', ensureAuthenticated, (req, res) => {
  if (!isAdmin(req.user.id)) {
    return res.status(403).send('Admin access required. Contact administrator.');
  }
  res.render('admin', { title: 'Admin Panel' });
});

// Balance test page
app.get('/balance-test', (req, res) => {
  res.render('balance-test', { title: 'Balance Test' });
});

// Get shop items
app.get('/api/shop/items', (req, res, next) => {
  const isPagedQuery = req.query.page || req.query.limit || req.query.category || req.query.search;
  if (isPagedQuery) {
    return next();
  }

  try {
    // Get Rust skins from Steam Market
    const rustSkins = db.prepare(`
      SELECT id, name, market_hash_name, image_url as image, price, 
             rarity, category, sync_source as source, 1 as stock
      FROM items 
      WHERE available = 1
      ORDER BY rarity DESC, price DESC
    `).all();
    
    // Get items from battle wins
    const battleWinItems = db.prepare(`
      SELECT id, name, price, stock, category, rarity, image, source, original_owner, battle_id
      FROM shop_items 
      WHERE stock > 0 
      ORDER BY created_at DESC
    `).all();
    
    // Combine all items
    const allItems = [...rustSkins, ...battleWinItems];
    
    return res.json({ 
      success: true, 
      items: allItems,
      botInventoryItems: rustSkins.length,
      battleWinItems: battleWinItems.length,
      totalItems: allItems.length,
      lastSync: new Date().toISOString()
    });
  } catch (error) {
    console.error('Shop items error:', error);
    return res.status(500).json({ success: false, error: 'Failed to load shop items' });
  }
});

// --- Chat API Endpoints ---
const fs = require('fs');
const CHAT_FILE = path.join(__dirname, 'chat-messages.json');

// Get chat messages
app.get('/api/chat/messages', (req, res) => {
  try {
    let messages = [];
    if (fs.existsSync(CHAT_FILE)) {
      const fileContent = fs.readFileSync(CHAT_FILE, 'utf8');
      const parsed = JSON.parse(fileContent);
      if (Array.isArray(parsed)) messages = parsed;
    }
    res.json(messages.slice(-50)); // Return last 50 messages, or an empty array
  } catch (error) {
    res.json([]);
  }
});

function handleChatSend(req, res) {
  try {
    const { message } = req.body;
    
    if (!message || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }
    
    // Check if user is muted
    const user = db.prepare('SELECT muted FROM users WHERE steamid = ?').get(req.user.id);
    if (user && user.muted === 1) {
      return res.status(403).json({ error: 'You are muted and cannot send messages' });
    }
    
    const messageData = {
      message: message.substring(0, 200),
      username: req.user.displayName,
      avatar: `https://avatars.steamstatic.com/${req.user._json?.avatarhash || 'default'}_medium.jpg`,
      timestamp: Date.now()
    };
    
    // Read existing messages
    let messages = [];
    try {
      messages = JSON.parse(fs.readFileSync(CHAT_FILE, 'utf8'));
    } catch (error) {
      messages = [];
    }
    
    // Add new message
    messages.push(messageData);
    
    // Keep only last 100 messages
    if (messages.length > 100) {
      messages = messages.slice(-100);
    }
    
    // Save to file
    fs.writeFileSync(CHAT_FILE, JSON.stringify(messages, null, 2));

    // Emit to all clients via WebSocket for real-time updates
    broadcastToClients('chat:message', messageData);

    return res.json({ success: true });
  } catch (error) {
    return res.status(500).json({ error: 'Failed to save message' });
  }
}

// Send chat message
app.post('/api/chat/send', ensureAuthenticated, handleChatSend);
// Backward-compatible alias used by legacy frontend code
app.post('/api/message', ensureAuthenticated, handleChatSend);

const adminRoutes = require('./routes/admin'); // Import admin routes
const roundsRoutes = require('./routes/rounds'); // Import rounds routes
const InventorySync = require('./src/InventorySync'); // Import inventory sync

app.use(adminRoutes); // Use admin routes
app.use('/api/rounds', roundsRoutes); // Use rounds routes

// Initialize inventory sync system
const inventorySync = new InventorySync(db);

// Start inventory sync if bot Steam ID is configured
if (process.env.BOT_STEAM_ID) {
  inventorySync.start();
  console.log(`🤖 Inventory sync started for bot: ${process.env.BOT_STEAM_ID}`);
} else {
  console.log('⚠️ BOT_STEAM_ID not configured - inventory sync disabled');
}

// Initialize jackpot game on server start
resetJackpotGame();

// --- Inventory Sync API Endpoints ---

// Manual inventory sync trigger
app.post('/api/inventory/sync', ensureAuthenticated, async (req, res) => {
  try {
    if (!isAdmin(req.user.id)) {
      return res.status(403).json({ success: false, error: 'Admin access required' });
    }
    
    await inventorySync.syncInventory();
    const stats = await inventorySync.getShopStats();
    
    return res.json({ 
      success: true, 
      message: 'Inventory sync completed',
      stats
    });
  } catch (error) {
    console.error('Manual sync error:', error);
    return res.status(500).json({ success: false, error: 'Sync failed' });
  }
});

// Get inventory sync stats
app.get('/api/inventory/stats', (req, res) => {
  try {
    inventorySync.getShopStats().then(stats => {
      res.json({ 
        success: true, 
        stats: {
          ...stats,
          syncRunning: inventorySync.isRunning,
          botSteamId: process.env.BOT_STEAM_ID || null
        }
      });
    }).catch(error => {
      res.status(500).json({ success: false, error: error.message });
    });
  } catch (error) {
    res.status(500).json({ success: false, error: 'Failed to get stats' });
  }
});

// Get bot inventory directly from Steam (for debugging)
app.get('/api/inventory/:steamid', async (req, res) => {
  try {
    const { steamid } = req.params;
    
    if (!steamid) {
      return res.status(400).json({ success: false, error: 'Steam ID required' });
    }
    
    const inventory = await inventorySync.fetchSteamInventory(steamid);
    
    return res.json({ 
      success: true, 
      steamid,
      itemCount: inventory.length,
      items: inventory.slice(0, 50) // Limit to first 50 items for response size
    });
  } catch (error) {
    console.error('Steam inventory fetch error:', error);
    return res.status(500).json({ success: false, error: 'Failed to fetch inventory' });
  }
});

// --- Shop API Endpoints ---

// Get all shop items (with pagination)
app.get('/api/shop/items', (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(100, parseInt(req.query.limit) || 50);
    const offset = (page - 1) * limit;
    const category = req.query.category || null;
    const search = req.query.search || '';
    
    let query = 'SELECT id, name, market_hash_name, price, image_url, category, rarity FROM items WHERE available = 1';
    let countQuery = 'SELECT COUNT(*) as total FROM items WHERE available = 1';
    const params = [];
    
    if (category) {
      query += ' AND category = ?';
      countQuery += ' AND category = ?';
      params.push(category);
    }
    
    if (search) {
      query += ' AND (name LIKE ? OR market_hash_name LIKE ?)';
      countQuery += ' AND (name LIKE ? OR market_hash_name LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }
    
    query += ' ORDER BY name ASC LIMIT ? OFFSET ?';
    
    const countParams = [...params];
    const items = db.prepare(query).all(...params, limit, offset);
    const countResult = db.prepare(countQuery).get(...countParams);
    const total = countResult.total;
    
    res.json({
      success: true,
      data: items,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    console.error('Shop items error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch shop items' });
  }
});

// Get featured shop items (limited set for homepage display)
app.get('/api/shop/featured', (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 12;
    
    const items = db.prepare(`
      SELECT id, name, market_hash_name, price, image_url, category, rarity 
      FROM items 
      WHERE available = 1 
      ORDER BY RANDOM() 
      LIMIT ?
    `).all(limit);
    
    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    console.error('Featured items error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch featured items' });
  }
});

// Search shop items
app.get('/api/shop/search', (req, res) => {
  try {
    const query = req.query.q || '';
    if (query.length < 2) {
      return res.json({ success: true, data: [] });
    }
    
    const searchTerm = `%${query}%`;
    const items = db.prepare(`
      SELECT id, name, market_hash_name, price, image_url, category, rarity 
      FROM items 
      WHERE available = 1 AND (name LIKE ? OR market_hash_name LIKE ?)
      ORDER BY name ASC
      LIMIT 50
    `).all(searchTerm, searchTerm);
    
    res.json({
      success: true,
      data: items
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ success: false, error: 'Failed to search items' });
  }
});

// Buy a skin (deduct from balance)
app.post('/api/shop/buy', ensureAuthenticated, (req, res) => {
  try {
    const { item_id } = req.body;
    const steamid = req.user.id;
    
    if (!item_id) {
      return res.status(400).json({ success: false, error: 'Item ID required' });
    }
    
    // Get item details
    const item = db.prepare('SELECT id, name, price FROM items WHERE id = ? AND available = 1').get(item_id);
    if (!item) {
      return res.status(404).json({ success: false, error: 'Item not found or unavailable' });
    }
    
    // Get user balance
    const user = db.prepare('SELECT balance FROM users WHERE steamid = ?').get(steamid);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }
    
    // Check sufficient balance
    if (user.balance < item.price) {
      return res.status(402).json({ 
        success: false, 
        error: 'Insufficient balance',
        required: item.price,
        balance: user.balance
      });
    }
    
    // Deduct balance and add to user inventory
    const newBalance = user.balance - item.price;
    db.prepare('UPDATE users SET balance = ? WHERE steamid = ?').run(newBalance, steamid);
    
    // Add to user inventory
    db.prepare(`
      INSERT INTO user_inventory (steamid, item_id, quantity)
      VALUES (?, ?, 1)
      ON CONFLICT(steamid, item_id) DO UPDATE SET quantity = quantity + 1
    `).run(steamid, item.id);
    
    res.json({
      success: true,
      message: 'Item purchased successfully',
      item: { id: item.id, name: item.name, price: item.price },
      newBalance
    });
  } catch (error) {
    console.error('Purchase error:', error);
    res.status(500).json({ success: false, error: 'Failed to purchase item' });
  }
});

// Sync shop items from Steam Market (admin only)
app.post('/api/shop/sync', ensureAuthenticated, async (req, res) => {
  try {
    const adminId = process.env.ADMIN_STEAMID;
    if (!adminId || req.user.id !== adminId) {
      return res.status(403).json({ success: false, error: 'Admin access required' });
    }
    
    // Load the sync function
    const { syncMarketItems } = require('./tools/sync-steam-market');
    
    res.json({ 
      success: true, 
      message: 'Market sync initiated. Check server logs for progress.',
      info: 'Sync runs asynchronously - this may take several minutes'
    });
    
    // Run async without blocking response
    syncMarketItems().catch(err => {
      console.error('Market sync failed:', err);
    });
    
  } catch (error) {
    console.error('Sync endpoint error:', error);
    res.status(500).json({ success: false, error: 'Failed to initiate sync' });
  }
});

// Get user's shop inventory
app.get('/api/user/shop-inventory', ensureAuthenticated, (req, res) => {
  try {
    const steamid = req.user.id;
    
    const inventory = db.prepare(`
      SELECT 
        ui.id,
        ui.item_id,
        ui.quantity,
        i.name,
        i.price,
        i.image_url,
        i.market_hash_name,
        i.category,
        i.rarity,
        ui.acquired_at
      FROM user_inventory ui
      JOIN items i ON ui.item_id = i.id
      WHERE ui.steamid = ?
      ORDER BY ui.acquired_at DESC
    `).all(steamid);
    
    res.json({
      success: true,
      data: inventory
    });
  } catch (error) {
    console.error('User inventory error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch user inventory' });
  }
});

// Get shop statistics
app.get('/api/shop/stats', (req, res) => {
  try {
    const totalItems = db.prepare('SELECT COUNT(*) as count FROM items WHERE available = 1').get().count;
    const totalValue = db.prepare('SELECT SUM(price) as total FROM items WHERE available = 1').get().total || 0;
    const avgPrice = db.prepare('SELECT AVG(price) as avg FROM items WHERE available = 1').get().avg || 0;
    
    const byCategory = db.prepare(`
      SELECT category, COUNT(*) as count, AVG(price) as avg_price
      FROM items
      WHERE available = 1
      GROUP BY category
    `).all();
    
    res.json({
      success: true,
      stats: {
        totalItems,
        totalValue,
        avgPrice: Math.round(avgPrice),
        byCategory
      }
    });
  } catch (error) {
    console.error('Stats error:', error);
    res.status(500).json({ success: false, error: 'Failed to fetch stats' });
  }
});

// --- Start Server ---
// Enable console input
process.stdin.setEncoding('utf8');
if (process.stdin.isTTY) {
  process.stdin.setRawMode(false);
}

server.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
  console.log(`Enhanced Battle System with Socket.IO enabled`);
  console.log(`Jackpot system initialized with round: ${currentJackpotGame.id}`);

  // Battles are stored in-memory only
  
  console.log('\n💻 Console Commands Available:');
  console.log('   addMoney("username", 50)     - Add $50 to user by name');
  console.log('   setMoney("username", 100)    - Set user balance to $100');
  console.log('   findUser("username")         - Search for users by name');
  console.log('   listUsers()                  - List all users and balances');
  console.log('   testBotWin()                 - Test bot win item transfer');
  console.log('   syncInventory()                 - Manual inventory sync');
  console.log('   getInventoryStats()             - Show inventory statistics');
  console.log('   listShopItems()                 - List all shop items');
  console.log('   listBanned()                 - List banned users');
  console.log('   listMuted()                  - List muted users');
  console.log('\n🔧 Admin Commands:');
  console.log('   restart                      - Restart server');
  console.log('   shutdown                     - Stop server');
  console.log('   status                       - Show server status');
  console.log('   clear battles                - Remove all battles');
  console.log('   clear jackpot                - Reset jackpot');
  console.log('   balance <user> <amount>      - Set user balance');
  console.log('   ban <user> [reason]          - Ban user');
  console.log('   unban <user>                 - Unban user');
  console.log('   mute <user> [reason]         - Mute user');
  console.log('   unmute <user>                - Unmute user');
  console.log('   db check                     - Check database');
  console.log('   logs                         - Show recent logs');
  console.log('   db check                     - Check database');
  console.log('   logs                         - Show recent logs');
  console.log('\n🔑 To become admin:');
  console.log('   1. Get your Steam ID from /api/user');
  console.log('   2. Add it to ADMIN_STEAMIDS array in server.js');
  console.log('   3. Restart server\n');
});
