const express = require('express');
const router = express.Router();
const db = require('../db');

function getAdminSteamIds() {
    const ids = [
        ...(process.env.ADMIN_STEAMIDS || '')
            .split(',')
            .map((id) => id.trim())
            .filter(Boolean),
        ...(process.env.ADMIN_STEAMID ? [process.env.ADMIN_STEAMID.trim()] : []),
    ];
    return new Set(ids);
}

function isAdmin(req, res, next) {
    if (!(req.isAuthenticated && req.isAuthenticated())) {
        return res.status(401).json({ success: false, message: 'Authentication required' });
    }

    const adminIds = getAdminSteamIds();
    if (req.user && adminIds.has(req.user.id)) {
        return next();
    }

    return res.status(403).json({ success: false, message: 'Unauthorized' });
}

// Add money to user account
router.post('/api/admin/add-money', isAdmin, async (req, res) => {
    const { userId, steamid, amount } = req.body;
    const targetSteamid = String(steamid || userId || '').trim();
    const parsedAmount = Number(amount);

    if (!targetSteamid || !Number.isFinite(parsedAmount) || parsedAmount <= 0) {
        return res.status(400).json({ success: false, message: 'Invalid input' });
    }

    try {
        const result = db.prepare('UPDATE users SET balance = balance + ?, updated_at = CURRENT_TIMESTAMP WHERE steamid = ?')
            .run(parsedAmount, targetSteamid);

        if (result.changes === 0) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }

        return res.json({ success: true, message: 'Money added successfully' });
    } catch (error) {
        console.error('Error adding money:', error);
        return res.status(500).json({ success: false, message: 'Internal server error' });
    }
});

module.exports = router;
