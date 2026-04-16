const https = require('https');

class InventorySync {
  constructor(database) {
    this.database = database;
    this.syncInterval = 5 * 60 * 1000; // 5 minutes
    this.isRunning = false;
    this.botSteamId = process.env.BOT_STEAM_ID;
  }

  async start() {
    if (this.isRunning) return;
    
    this.isRunning = true;
    console.log('🔄 Starting automatic inventory sync...');
    
    // Initial sync
    await this.syncInventory();
    
    // Set up recurring sync
    this.intervalId = setInterval(() => {
      this.syncInventory().catch(console.error);
    }, this.syncInterval);
  }

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
    console.log('⏹️ Inventory sync stopped');
  }

  async syncInventory() {
    try {
      console.log('🔄 Syncing bot inventory...');
      
      // Fetch bot inventory from Steam
      const steamInventory = await this.fetchSteamInventory(this.botSteamId);
      
      if (!steamInventory || steamInventory.length === 0) {
        console.log('⚠️ No items found in bot inventory');
        await this.markAllItemsUnavailable();
        return;
      }

      // Process each item
      const processedItems = [];
      for (const steamItem of steamInventory) {
        try {
          const processedItem = await this.processInventoryItem(steamItem);
          if (processedItem) {
            processedItems.push(processedItem);
          }
        } catch (error) {
          console.error(`Error processing item ${steamItem.market_hash_name}:`, error);
        }
      }

      // Update database
      await this.updateShopInventory(processedItems);
      
      console.log(`✅ Inventory sync complete: ${processedItems.length} items processed`);
      
    } catch (error) {
      console.error('❌ Inventory sync failed:', error);
    }
  }

  async fetchSteamInventory(steamId) {
    return new Promise((resolve, reject) => {
      const url = `https://steamcommunity.com/inventory/${steamId}/252490/2?l=english&count=5000`;
      
      https.get(url, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const json = JSON.parse(data);
            
            if (!json.success || !json.assets || !json.descriptions) {
              resolve([]);
              return;
            }

            // Combine assets with descriptions
            const items = json.assets.map(asset => {
              const description = json.descriptions.find(d => 
                d.classid === asset.classid && d.instanceid === asset.instanceid
              );
              
              return {
                assetid: asset.assetid,
                classid: asset.classid,
                instanceid: asset.instanceid,
                amount: parseInt(asset.amount) || 1,
                market_hash_name: description?.market_hash_name || 'Unknown Item',
                name: description?.market_name || description?.name || 'Unknown Item',
                type: description?.type || 'Rust Item',
                icon_url: description?.icon_url,
                tradable: description?.tradable === 1,
                marketable: description?.marketable === 1,
                rarity: this.extractRarity(description?.tags || []),
                category: this.extractCategory(description?.tags || [])
              };
            });

            resolve(items.filter(item => item.tradable && item.marketable));
          } catch (e) {
            reject(new Error(`Failed to parse Steam inventory: ${e.message}`));
          }
        });
      }).on('error', reject);
    });
  }

  async processInventoryItem(steamItem) {
    try {
      // Get image URL from Steam
      const imageUrl = steamItem.icon_url 
        ? `https://community.cloudflare.steamstatic.com/economy/image/${steamItem.icon_url}`
        : '/static/img/heads.png';

      // Fetch price from Rust.tm API
      const price = await this.fetchItemPrice(steamItem.market_hash_name);

      return {
        steam_assetid: steamItem.assetid,
        name: steamItem.name,
        market_hash_name: steamItem.market_hash_name,
        image_url: imageUrl,
        price: price,
        type: steamItem.type,
        rarity: steamItem.rarity,
        category: steamItem.category,
        available: true,
        updated_at: new Date().toISOString()
      };
    } catch (error) {
      console.error(`Error processing item ${steamItem.market_hash_name}:`, error);
      return null;
    }
  }

  async fetchItemPrice(marketHashName) {
    try {
      // Try Rust.tm API first
      const rustTmPrice = await this.fetchRustTmPrice(marketHashName);
      if (rustTmPrice > 0) return rustTmPrice;

      // Fallback to Steam Market API
      const steamPrice = await this.fetchSteamPrice(marketHashName);
      if (steamPrice > 0) return steamPrice;

      // Default price if no API data
      return 100; // $1.00 in cents
    } catch (error) {
      console.error(`Price fetch error for ${marketHashName}:`, error);
      return 100;
    }
  }

  async fetchRustTmPrice(marketHashName) {
    return new Promise((resolve) => {
      const url = `https://rust.tm/api/v2/search-items?title=${encodeURIComponent(marketHashName)}`;
      
      https.get(url, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const json = JSON.parse(data);
            if (json.data && json.data.length > 0) {
              const price = Math.round(json.data[0].price * 100); // Convert to cents
              resolve(price);
            } else {
              resolve(0);
            }
          } catch (e) {
            resolve(0);
          }
        });
      }).on('error', () => resolve(0));
    });
  }

  async fetchSteamPrice(marketHashName) {
    return new Promise((resolve) => {
      const url = `https://steamcommunity.com/market/priceoverview/?appid=252490&currency=1&market_hash_name=${encodeURIComponent(marketHashName)}`;
      
      https.get(url, (res) => {
        let data = '';
        res.on('data', chunk => data += chunk);
        res.on('end', () => {
          try {
            const json = JSON.parse(data);
            if (json.success && json.lowest_price) {
              const price = Math.round(parseFloat(json.lowest_price.replace('$', '')) * 100);
              resolve(price);
            } else {
              resolve(0);
            }
          } catch (e) {
            resolve(0);
          }
        });
      }).on('error', () => resolve(0));
    });
  }

  async updateShopInventory(processedItems) {
    const db = this.database;
    
    // Get current shop items
    const currentItems = await db.prepare('SELECT * FROM items WHERE available = 1').all();
    const currentAssetIds = new Set(currentItems.map(item => item.steam_assetid));
    const newAssetIds = new Set(processedItems.map(item => item.steam_assetid));

    // Mark items as unavailable if they're no longer in bot inventory
    for (const currentItem of currentItems) {
      if (currentItem.steam_assetid && !newAssetIds.has(currentItem.steam_assetid)) {
        await db.prepare(`
          UPDATE items 
          SET available = 0, updated_at = CURRENT_TIMESTAMP 
          WHERE steam_assetid = ?
        `).run(currentItem.steam_assetid);
        console.log(`❌ Marked item unavailable: ${currentItem.name}`);
      }
    }

    // Add or update items from bot inventory
    for (const item of processedItems) {
      const existingItem = await db.prepare(`
        SELECT * FROM items WHERE steam_assetid = ?
      `).get(item.steam_assetid);

      if (existingItem) {
        // Update existing item
        await db.prepare(`
          UPDATE items 
          SET name = ?, price = ?, image_url = ?, available = 1, updated_at = CURRENT_TIMESTAMP
          WHERE steam_assetid = ?
        `).run(item.name, item.price, item.image_url, item.steam_assetid);
      } else {
        // Insert new item
        await db.prepare(`
          INSERT INTO items (
            steam_assetid, name, market_hash_name, image_url, price, 
            type, rarity, category, available, created_at, updated_at
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
        `).run(
          item.steam_assetid,
          item.name,
          item.market_hash_name,
          item.image_url,
          item.price,
          item.type || 'Rust Item',
          item.rarity || 'common',
          item.category || 'weapon'
        );
        console.log(`✅ Added new item: ${item.name} - $${(item.price/100).toFixed(2)}`);
      }
    }
  }

  async markAllItemsUnavailable() {
    await this.database.prepare(`
      UPDATE items 
      SET available = 0, updated_at = CURRENT_TIMESTAMP 
      WHERE available = 1
    `).run();
    console.log('❌ Marked all items as unavailable');
  }

  extractRarity(tags) {
    const rarityTag = tags.find(tag => tag.category === 'Rarity');
    if (rarityTag) {
      const rarity = rarityTag.localized_tag_name.toLowerCase();
      if (rarity.includes('common')) return 'common';
      if (rarity.includes('uncommon')) return 'uncommon';
      if (rarity.includes('rare')) return 'rare';
      if (rarity.includes('epic')) return 'epic';
      if (rarity.includes('legendary')) return 'legendary';
      if (rarity.includes('mythical')) return 'mythical';
    }
    return 'common';
  }

  extractCategory(tags) {
    const typeTag = tags.find(tag => tag.category === 'Type');
    if (typeTag) {
      const type = typeTag.localized_tag_name.toLowerCase();
      if (type.includes('weapon') || type.includes('gun') || type.includes('rifle')) return 'weapon';
      if (type.includes('armor') || type.includes('clothing') || type.includes('jacket')) return 'armor';
      if (type.includes('tool') || type.includes('hammer') || type.includes('hatchet')) return 'tool';
      if (type.includes('resource') || type.includes('material')) return 'resource';
    }
    return 'weapon';
  }

  async getShopStats() {
    const db = this.database;
    
    const stats = await db.prepare(`
      SELECT 
        COUNT(*) as total_items,
        COUNT(CASE WHEN available = 1 THEN 1 END) as available_items,
        AVG(CASE WHEN available = 1 THEN price END) as avg_price,
        SUM(CASE WHEN available = 1 THEN price END) as total_value
      FROM items
    `).get();

    return {
      totalItems: stats.total_items || 0,
      availableItems: stats.available_items || 0,
      averagePrice: Math.round(stats.avg_price || 0),
      totalValue: stats.total_value || 0,
      lastSync: new Date().toISOString()
    };
  }
}

module.exports = InventorySync;