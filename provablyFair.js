const crypto = require('crypto');
const axios = require('axios');

class ProvablyFairSystem {
    constructor() {
        this.randomOrgApiKey = process.env.RANDOM_ORG_API_KEY || null;
        this.maxRetries = 3;
        this.retryDelay = 10000; // 10 seconds
    }

    /**
     * Generate a random server seed
     */
    generateServerSeed() {
        return crypto.randomBytes(32).toString('hex');
    }

    /**
     * Create SHA256 hash of server seed
     */
    hashServerSeed(serverSeed) {
        return crypto.createHash('sha256').update(serverSeed).digest('hex');
    }

    /**
     * Get random seed from Random.org with fallback
     */
    async getRandomSeed(isGiveaway = false) {
        const maxAttempts = isGiveaway ? 1 : this.maxRetries;
        
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                if (this.randomOrgApiKey) {
                    const response = await axios.post('https://api.random.org/json-rpc/4/invoke', {
                        jsonrpc: '2.0',
                        method: 'generateStrings',
                        params: {
                            apiKey: this.randomOrgApiKey,
                            n: 1,
                            length: 32,
                            characters: 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
                        },
                        id: Date.now()
                    }, {
                        timeout: 8000 // 8 second timeout
                    });

                    if (response.data && response.data.result && response.data.result.random) {
                        return {
                            seed: response.data.result.random.data[0],
                            source: 'random.org',
                            attempt: attempt
                        };
                    }
                }
                
                throw new Error('Random.org API unavailable or invalid response');
                
            } catch (error) {
                console.log(`Random.org attempt ${attempt}/${maxAttempts} failed:`, error.message);
                
                if (attempt < maxAttempts) {
                    await this.sleep(this.retryDelay);
                }
            }
        }

        // Fallback to crypto random
        console.log('Using fallback random generation');
        return {
            seed: crypto.randomBytes(16).toString('hex'),
            source: 'fallback',
            attempt: maxAttempts
        };
    }

    /**
     * Generate the final ticket from seeds
     */
    generateTicket(serverSeed, randomSeed = null) {
        const mod = randomSeed ? `${serverSeed}-${randomSeed}` : serverSeed;
        return this.deterministicFloatFromSeed(mod);
    }

    /**
     * Deterministically map a seed string to a float in [0, 1)
     * using SHA-256 and the first 52 bits (safe integer precision).
     */
    deterministicFloatFromSeed(seedString) {
        const hashHex = crypto.createHash('sha256').update(seedString).digest('hex');
        const first52BitsHex = hashHex.slice(0, 13); // 13 hex chars = 52 bits
        const numerator = parseInt(first52BitsHex, 16);
        const denominator = Math.pow(2, 52);
        const raw = numerator / denominator;
        return Number(raw.toFixed(8));
    }

    /**
     * Complete provably fair generation for a round
     */
    async generateProvablyFairRound(gameType = 'battle', isGiveaway = false) {
        // Generate server seed and hash
        const serverSeed = this.generateServerSeed();
        const serverSeedHash = this.hashServerSeed(serverSeed);
        
        // Get random seed from Random.org
        const randomResult = await this.getRandomSeed(isGiveaway);
        const randomSeed = randomResult.seed;
        
        // Generate final ticket
        const ticket = this.generateTicket(serverSeed, randomSeed);
        
        // Create mod string
        const mod = randomSeed ? `${serverSeed}-${randomSeed}` : serverSeed;
        
        return {
            serverSeed,
            serverSeedHash,
            randomSeed,
            mod,
            ticket,
            gameType,
            randomSource: randomResult.source,
            randomAttempt: randomResult.attempt,
            timestamp: new Date(),
            isGiveaway
        };
    }

    /**
     * Verify a round's fairness
     */
    verifyRound(serverSeed, randomSeed, expectedTicket) {
        const calculatedTicket = this.generateTicket(serverSeed, randomSeed);
        const serverSeedHash = this.hashServerSeed(serverSeed);
        
        return {
            isValid: Math.abs(calculatedTicket - expectedTicket) < 0.00000001, // Account for floating point precision
            calculatedTicket,
            expectedTicket,
            serverSeedHash,
            mod: randomSeed ? `${serverSeed}-${randomSeed}` : serverSeed
        };
    }

    /**
     * Sleep utility for retry delays
     */
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

module.exports = ProvablyFairSystem;
