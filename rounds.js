const express = require('express');
const router = express.Router();
const { createRound, joinSeat, finishRound, getRound } = require('../models/Round');

router.post('/create', (req, res) => {
    try {
        const { mode } = req.body;
        if (!['1v1', '3way', '4way', '5way'].includes(mode)) {
            return res.status(400).json({ success: false, error: 'Invalid mode' });
        }
        const round = createRound(mode);
        return res.json({ success: true, round });
    } catch (error) {
        return res.status(500).json({ success: false, error: error.message });
    }
});

router.post('/:id/join', (req, res) => {
    try {
        const { id } = req.params;
        const { seatNumber, userId } = req.body;
        if (!Number.isInteger(Number(seatNumber)) || Number(seatNumber) <= 0 || !userId) {
            return res.status(400).json({ success: false, error: 'Invalid seatNumber/userId' });
        }
        joinSeat(id, Number(seatNumber), userId);
        return res.json({ success: true });
    } catch (error) {
        return res.status(400).json({ success: false, error: error.message });
    }
});

router.post('/:id/finish', (req, res) => {
    try {
        const { id } = req.params;
        const { winningTicket, winningSeat } = req.body;
        finishRound(id, winningTicket, winningSeat);
        return res.json({ success: true });
    } catch (error) {
        return res.status(400).json({ success: false, error: error.message });
    }
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const round = getRound(id);
    if (!round) {
        return res.status(404).json({ success: false, error: 'Round not found' });
    }
    return res.json({ success: true, round });
});

module.exports = router;
