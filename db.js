// SQLite database (better-sqlite3) with schema compatible with Postgres
// In Postgres, map DATETIME -> timestamp, CURRENT_TIMESTAMP -> now()

const Database = require('better-sqlite3');
const path = require('path');

const db = new Database(path.join(__dirname, 'data.sqlite'));

db.pragma('journal_mode = WAL');

// Create tables
// Note: Keep naming and types friendly for Postgres migrations later
// - TEXT -> text / varchar
// - DATETIME DEFAULT CURRENT_TIMESTAMP -> timestamp default now()
// - INTEGER -> integer / bigint as needed
// - Use ISO-like field names and avoid SQLite-specific features

db.exec(`
CREATE TABLE IF NOT EXISTS users (
  steamid TEXT PRIMARY KEY,
  display_name TEXT,
  avatar_hash TEXT,
  trade_url TEXT,
  double_down_enabled INTEGER DEFAULT 1,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS deposits (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  steamid TEXT NOT NULL,
  game_type TEXT NOT NULL,
  players INTEGER,
  seat INTEGER,
  item_ids TEXT NOT NULL,
  status TEXT NOT NULL,
  bot_offer_id TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (steamid) REFERENCES users (steamid)
);

CREATE INDEX IF NOT EXISTS idx_deposits_user ON deposits (steamid);

CREATE TABLE IF NOT EXISTS battles (
  id INTEGER PRIMARY KEY,
  players INTEGER NOT NULL,
  total INTEGER DEFAULT 0,
  entries INTEGER DEFAULT 0,
  status INTEGER DEFAULT 0,
  creator_steamid TEXT,
  server_seed TEXT,
  server_seed_hash TEXT,
  client_seed TEXT,
  nonce INTEGER DEFAULT 0,
  roll_result REAL,
  join_range TEXT,
  winner_steamid TEXT,
  battle_data TEXT,
  hash TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME,
  FOREIGN KEY (creator_steamid) REFERENCES users (steamid)
);

CREATE INDEX IF NOT EXISTS idx_battles_status ON battles (status);
CREATE INDEX IF NOT EXISTS idx_battles_creator ON battles (creator_steamid);

CREATE TABLE IF NOT EXISTS battle_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  steamid TEXT NOT NULL,
  battle_id TEXT NOT NULL,
  winner TEXT,
  amount INTEGER,
  chance INTEGER,
  gamemode TEXT,
  won INTEGER DEFAULT 0,
  userDeposit INTEGER,
  profit INTEGER,
  timestamp INTEGER,
  FOREIGN KEY (steamid) REFERENCES users (steamid)
);

CREATE INDEX IF NOT EXISTS idx_battle_history_user ON battle_history (steamid);
CREATE INDEX IF NOT EXISTS idx_battle_history_timestamp ON battle_history (timestamp);

CREATE TABLE IF NOT EXISTS user_bans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  steamid TEXT NOT NULL,
  banned INTEGER DEFAULT 0,
  muted INTEGER DEFAULT 0,
  ban_reason TEXT,
  mute_reason TEXT,
  banned_at DATETIME,
  muted_at DATETIME,
  banned_by TEXT,
  muted_by TEXT,
  FOREIGN KEY (steamid) REFERENCES users (steamid)
);

CREATE INDEX IF NOT EXISTS idx_user_bans_steamid ON user_bans (steamid);

CREATE TABLE IF NOT EXISTS shop_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  price INTEGER NOT NULL,
  stock INTEGER DEFAULT 1,
  category TEXT DEFAULT 'weapon',
  rarity TEXT DEFAULT 'common',
  image TEXT,
  source TEXT DEFAULT 'bot_win',
  original_owner TEXT,
  battle_id INTEGER,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_shop_items_category ON shop_items (category);
CREATE INDEX IF NOT EXISTS idx_shop_items_source ON shop_items (source);

CREATE TABLE IF NOT EXISTS items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  market_hash_name TEXT UNIQUE,
  price INTEGER NOT NULL,
  image_url TEXT,
  sync_source TEXT DEFAULT 'steam_market',
  available INTEGER DEFAULT 1,
  steam_classid TEXT,
  steam_instanceid TEXT,
  rarity TEXT DEFAULT 'common',
  category TEXT DEFAULT 'weapon',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_items_market_hash ON items (market_hash_name);
CREATE INDEX IF NOT EXISTS idx_items_available ON items (available);
CREATE INDEX IF NOT EXISTS idx_items_category ON items (category);
CREATE INDEX IF NOT EXISTS idx_items_sync_source ON items (sync_source);

CREATE TABLE IF NOT EXISTS user_inventory (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  steamid TEXT NOT NULL,
  item_id INTEGER NOT NULL,
  quantity INTEGER DEFAULT 1,
  acquired_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (steamid) REFERENCES users (steamid),
  FOREIGN KEY (item_id) REFERENCES items (id),
  UNIQUE(steamid, item_id)
);

CREATE INDEX IF NOT EXISTS idx_user_inventory_steamid ON user_inventory (steamid);
CREATE INDEX IF NOT EXISTS idx_user_inventory_item ON user_inventory (item_id);

CREATE TABLE IF NOT EXISTS provably_fair_rounds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  round_id TEXT UNIQUE NOT NULL,
  game_type TEXT NOT NULL,
  server_seed TEXT NOT NULL,
  server_seed_hash TEXT NOT NULL,
  random_seed TEXT,
  mod TEXT NOT NULL,
  ticket REAL NOT NULL,
  random_source TEXT DEFAULT 'fallback',
  random_attempt INTEGER DEFAULT 1,
  is_giveaway INTEGER DEFAULT 0,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  completed_at DATETIME
);

CREATE INDEX IF NOT EXISTS idx_provably_fair_round_id ON provably_fair_rounds (round_id);
CREATE INDEX IF NOT EXISTS idx_provably_fair_game_type ON provably_fair_rounds (game_type);

CREATE TABLE IF NOT EXISTS rounds (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  roundId TEXT UNIQUE NOT NULL,
  mode TEXT NOT NULL,
  seats TEXT NOT NULL,
  winningTicket REAL,
  winningSeat INTEGER,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_rounds_roundId ON rounds (roundId);
`);

// Add columns if they don't exist (for existing databases)
try {
  db.exec(`ALTER TABLE users ADD COLUMN double_down_enabled INTEGER DEFAULT 1;`);
} catch (e) {
  // Column already exists, ignore error
}

try {
  db.exec(`ALTER TABLE users ADD COLUMN balance INTEGER DEFAULT 0;`);
} catch (e) {
  // Column already exists, ignore error
}

try {
  db.exec(`ALTER TABLE users ADD COLUMN banned INTEGER DEFAULT 0;`);
} catch (e) {
  // Column already exists, ignore error
}

try {
  db.exec(`ALTER TABLE users ADD COLUMN muted INTEGER DEFAULT 0;`);
} catch (e) {
  // Column already exists, ignore error
}

// Add provably fair columns to battles table
try {
  db.exec(`ALTER TABLE battles ADD COLUMN random_seed TEXT;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN mod TEXT;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN ticket REAL;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN random_source TEXT DEFAULT 'fallback';`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN random_attempt INTEGER DEFAULT 1;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN join_range TEXT;`);
} catch (e) {}

// Add new battle system columns
try {
  db.exec(`ALTER TABLE battles ADD COLUMN hash TEXT;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN game_mode INTEGER;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN players_data TEXT;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN ticket_ranges TEXT;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN user_coin_choice INTEGER;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN data TEXT;`);
} catch (e) {}

// Add battle state columns for persistence
try {
  db.exec(`ALTER TABLE battles ADD COLUMN is_open INTEGER DEFAULT 0;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE battles ADD COLUMN ended_at DATETIME;`);
} catch (e) {}

// Add available column for inventory sync
try {
  db.exec(`ALTER TABLE items ADD COLUMN available INTEGER DEFAULT 1;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE items ADD COLUMN steam_assetid TEXT;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE items ADD COLUMN market_hash_name TEXT;`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE items ADD COLUMN rarity TEXT DEFAULT 'common';`);
} catch (e) {}

try {
  db.exec(`ALTER TABLE items ADD COLUMN category TEXT DEFAULT 'weapon';`);
} catch (e) {}

// Create jackpot rounds table
try {
  db.exec(`
    CREATE TABLE IF NOT EXISTS jackpot_rounds (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      round_id TEXT UNIQUE NOT NULL,
      server_seed TEXT NOT NULL,
      server_seed_hash TEXT NOT NULL,
      client_seed TEXT NOT NULL,
      nonce INTEGER NOT NULL,
      roll_result REAL NOT NULL,
      winning_ticket REAL NOT NULL,
      total_tickets REAL NOT NULL,
      winner_steamid TEXT,
      winner_name TEXT,
      total_amount REAL NOT NULL,
      random_source TEXT DEFAULT 'fallback',
      deposits_data TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);
} catch (e) {
  console.log('Jackpot rounds table already exists or error:', e.message);
}

module.exports = db;