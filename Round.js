const db = require('../db');

function generateSeats(mode) {
    const modeMap = { '1v1': 2, '3way': 3, '4way': 4, '5way': 5 };
    const n = modeMap[mode];
    return Array.from({ length: n }, (_, i) => ({
        seat: i + 1,
        min: i / n,
        max: (i + 1) / n,
        user: null
    }));
}

function createRound(mode) {
    const roundId = Date.now().toString();
    const seats = generateSeats(mode);
    
    db.prepare(`INSERT INTO rounds (roundId, mode, seats, createdAt) VALUES (?, ?, ?, ?)`)
        .run(roundId, mode, JSON.stringify(seats), new Date().toISOString());
    
    return { roundId, mode, seats };
}

function joinSeat(roundId, seatNumber, userId) {
    const round = db.prepare(`SELECT * FROM rounds WHERE roundId = ?`).get(roundId);
    if (!round) throw new Error("Round not found");

    const seats = JSON.parse(round.seats);
    if (!seats[seatNumber - 1]) throw new Error("Invalid seat number");
    
    seats[seatNumber - 1].user = userId;
    
    db.prepare(`UPDATE rounds SET seats = ? WHERE roundId = ?`)
        .run(JSON.stringify(seats), roundId);
}

function finishRound(roundId, winningTicket, winningSeat) {
    db.prepare(`UPDATE rounds SET winningTicket = ?, winningSeat = ? WHERE roundId = ?`)
        .run(winningTicket, winningSeat, roundId);
}

function getRound(roundId) {
    const round = db.prepare(`SELECT * FROM rounds WHERE roundId = ?`).get(roundId);
    if (round) round.seats = JSON.parse(round.seats);
    return round;
}

module.exports = { createRound, joinSeat, finishRound, getRound };
