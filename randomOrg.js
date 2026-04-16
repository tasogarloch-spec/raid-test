const https = require('https');
const crypto = require('crypto');

class RandomOrgService {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.baseUrl = 'api.random.org';
    }

    async generateSignedString(gameId, gameType = 'battle') {
        const requestData = {
            jsonrpc: '2.0',
            method: 'generateSignedStrings',
            params: {
                apiKey: this.apiKey,
                n: 1,
                length: 15,
                characters: '1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ',
                replacement: false,
                userData: {
                    game: gameType,
                    id: gameId
                }
            },
            id: Date.now()
        };

        return new Promise((resolve, reject) => {
            const postData = JSON.stringify(requestData);
            
            const options = {
                hostname: this.baseUrl,
                port: 443,
                path: '/json-rpc/4/invoke',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(postData)
                }
            };

            const req = https.request(options, (res) => {
                let data = '';
                
                res.on('data', (chunk) => {
                    data += chunk;
                });
                
                res.on('end', () => {
                    try {
                        const response = JSON.parse(data);
                        if (response.error) {
                            reject(new Error(response.error.message));
                        } else {
                            resolve(response.result);
                        }
                    } catch (error) {
                        reject(error);
                    }
                });
            });

            req.on('error', (error) => {
                reject(error);
            });

            req.write(postData);
            req.end();
        });
    }

    async generateRandomSeedWithRetry(gameId, gameType = 'battle', maxAttempts = 3) {
        for (let attempt = 1; attempt <= maxAttempts; attempt++) {
            try {
                console.log(`[Random.org] Attempt ${attempt}/${maxAttempts} for game ${gameId}`);
                const result = await this.generateSignedString(gameId, gameType);
                
                return {
                    success: true,
                    randomSeed: result.random.data[0],
                    signature: result.signature,
                    serialNumber: result.random.serialNumber,
                    completionTime: result.random.completionTime,
                    fullResponse: result.random,
                    attempt: attempt
                };
            } catch (error) {
                console.log(`[Random.org] Attempt ${attempt} failed:`, error.message);
                
                if (attempt === maxAttempts) {
                    return {
                        success: false,
                        error: error.message,
                        fallback: true,
                        attempt: attempt
                    };
                }
                
                // Wait 10 seconds before next attempt
                await new Promise(resolve => setTimeout(resolve, 10000));
            }
        }
    }

    generateFallbackSeed() {
        return crypto.randomBytes(8).toString('hex');
    }
}

module.exports = RandomOrgService;