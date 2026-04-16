const express = require('express');
const router = express.Router();
const battleSystem = require('../battle-system');
const db = require('../db');

// Authentication middleware
function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated && req.isAuthenticated()) {
        return next();
    }
    return res.json({ success: false, message: 'Authentication required' });
}

// Get active battles
router.get('/battles/active', (req, res) => {
    try {
        // SYNC: Combine battles from both systems
        const dbBattles = battleSystem.getActiveBattles();
        const globalBattles = req.app.get('globalBattles');
        const battlesStore = req.app.get('battlesStore');
        
        const socketBattles = globalBattles ? Array.from(globalBattles.values())
            .filter(b => b.status === 'waiting')
            .map(b => ({
                id: b.id,
                players: b.gameMode,
                status: 0,
                entries: Object.keys(b.players).length,
                total: Object.values(b.players).reduce((sum, p) => sum + parseInt(p.value.replace('$', '').replace('.', '') || '0'), 0),
                occupied_seats: Object.keys(b.players).length,
                total_seats: b.gameMode,
                created_at: b.createdAt
            })) : [];
        
        const restBattles = battlesStore ? battlesStore.filter(b => b.status === 0) : [];
        
        const allBattles = [...dbBattles, ...socketBattles, ...restBattles];
        res.json({ success: true, battles: allBattles });
    } catch (error) {
        console.error('Error getting active battles:', error);
        res.json({ success: false, message: 'Failed to load battles' });
    }
});

// Get specific battle
router.get('/battle/:id', (req, res) => {
    try {
        const battleId = parseInt(req.params.id);
        const battle = battleSystem.getBattle(battleId);
        
        if (!battle) {
            return res.json({ success: false, message: 'Battle not found' });
        }

        const seats = battleSystem.getBattleSeats(battleId);
        const tickets = battleSystem.getBattleTickets(battleId);

        res.json({
            success: true,
            battle: {
                ...battle,
                seats,
                tickets,
                occupied_seats: seats.filter(s => s.status === 'occupied').length
            }
        });
    } catch (error) {
        console.error('Error getting battle:', error);
        res.json({ success: false, message: 'Failed to load battle' });
    }
});

// Create new battle
router.post('/battle/create', ensureAuthenticated, (req, res) => {
    try {
        const { gameMode, depositAmount, seatNumber } = req.body;
        
        if (!gameMode || !depositAmount || !seatNumber) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        if (gameMode < 2 || gameMode > 5) {
            return res.status(400).json({ success: false, message: 'Invalid game mode' });
        }

        if (depositAmount < 100) { // Minimum $1.00
            return res.status(400).json({ success: false, message: 'Minimum deposit is $1.00' });
        }

        // Check user balance
        const user = db.prepare('SELECT balance FROM users WHERE steamid = ?').get(req.user.id);
        if (!user || user.balance < depositAmount) {
            return res.status(400).json({ success: false, message: 'Insufficient balance' });
        }

        // Create battle
        const battleId = battleSystem.createBattle(req.user.id, gameMode, depositAmount);
        
        // Join the battle in the selected seat
        battleSystem.joinBattle(battleId, req.user.id, seatNumber, depositAmount);
        
        // Deduct from user balance
        db.prepare('UPDATE users SET balance = balance - ? WHERE steamid = ?')
            .run(depositAmount, req.user.id);

        // SYNC: Notify Socket.IO clients
        const io = req.app.get('io');
        if (io) {
            io.emit('battleCreated', {
                id: battleId,
                gameMode: gameMode,
                status: 'waiting',
                players: { [seatNumber]: { name: req.user.displayName, value: `$${(depositAmount/100).toFixed(2)}` } }
            });
        }

        res.json({ success: true, battleId });
    } catch (error) {
        console.error('Error creating battle:', error);
        res.status(500).json({ success: false, message: error.message || 'Failed to create battle' });
    }
});

// Join battle
router.post('/battle/join', ensureAuthenticated, (req, res) => {
    try {
        const { battleId, seatNumber, depositAmount } = req.body;
        
        if (!battleId || !seatNumber || !depositAmount) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        if (depositAmount < 100) { // Minimum $1.00
            return res.status(400).json({ success: false, message: 'Minimum deposit is $1.00' });
        }

        // Check user balance
        const user = db.prepare('SELECT balance FROM users WHERE steamid = ?').get(req.user.id);
        if (!user || user.balance < depositAmount) {
            return res.status(400).json({ success: false, message: 'Insufficient balance' });
        }

        // Join battle
        battleSystem.joinBattle(battleId, req.user.id, seatNumber, depositAmount);
        
        // Deduct from user balance
        db.prepare('UPDATE users SET balance = balance - ? WHERE steamid = ?')
            .run(depositAmount, req.user.id);

        // SYNC: Notify Socket.IO clients
        const io = req.app.get('io');
        if (io) {
            io.emit('battleUpdated', {
                id: battleId,
                position: seatNumber,
                player: { name: req.user.displayName, value: `$${(depositAmount/100).toFixed(2)}` }
            });
        }

        res.json({ success: true });
    } catch (error) {
        console.error('Error joining battle:', error);
        res.status(500).json({ success: false, message: error.message || 'Failed to join battle' });
    }
});

// Call bot
router.post('/battle/call-bot', (req, res) => {
    try {
        const { battleId, seatNumber } = req.body;
        
        if (!battleId || !seatNumber) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }

        battleSystem.callBot(battleId, seatNumber);
        res.json({ success: true });
    } catch (error) {
        console.error('Error calling bot:', error);
        res.status(500).json({ success: false, message: error.message || 'Failed to call bot' });
    }
});

// Get battle history for user
router.get('/battle/history', ensureAuthenticated, (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = 20;
        const offset = (page - 1) * limit;

        const history = db.prepare(`
            SELECT bh.*, u.display_name as winner_name
            FROM battle_history bh
            LEFT JOIN users u ON bh.winner = u.steamid
            WHERE bh.steamid = ?
            ORDER BY bh.timestamp DESC
            LIMIT ? OFFSET ?
        `).all(req.user.id, limit, offset);

        const total = db.prepare(`
            SELECT COUNT(*) as count FROM battle_history WHERE steamid = ?
        `).get(req.user.id);

        res.json({
            success: true,
            history,
            pagination: {
                page,
                limit,
                total: total.count,
                pages: Math.ceil(total.count / limit)
            }
        });
    } catch (error) {
        console.error('Error getting battle history:', error);
        res.status(500).json({ success: false, message: 'Failed to load history' });
    }
});

// Get provably fair data for battle
router.get('/battle/:id/provably-fair', (req, res) => {
    try {
        const battleId = parseInt(req.params.id);
        const battle = battleSystem.getBattle(battleId);
        
        if (!battle) {
            return res.json({ success: false, message: 'Battle not found' });
        }

        if (battle.status !== 1) {
            return res.json({ success: false, message: 'Battle not completed' });
        }

        const tickets = battleSystem.getBattleTickets(battleId);
        
        res.json({
            success: true,
            provablyFair: {
                battleId: battle.id,
                serverSeed: battle.server_seed,
                serverSeedHash: battle.server_seed_hash,
                randomSeed: battle.random_seed,
                mod: battle.mod,
                ticket: battle.ticket,
                winner: battle.winner_steamid,
                tickets
            }
        });
    } catch (error) {
        console.error('Error getting provably fair data:', error);
        res.json({ success: false, message: 'Failed to load provably fair data' });
    }
});

module.exports = router;