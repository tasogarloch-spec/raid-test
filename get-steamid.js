// Quick script to get your Steam ID for admin setup
// Run this after logging in to your site

const db = require('./db');

console.log('🔍 Finding your Steam ID...\n');

// Get all users from database
const users = db.prepare('SELECT steamid, display_name, balance FROM users ORDER BY updated_at DESC LIMIT 10').all();

if (users.length === 0) {
  console.log('❌ No users found. Make sure you\'ve logged in to the site first.');
  process.exit(1);
}

console.log('📋 Recent users (most recent first):');
users.forEach((user, index) => {
  console.log(`${index + 1}. ${user.display_name} - ${user.steamid} - $${((user.balance || 0)/100).toFixed(2)}`);
});

console.log('\n📝 To become admin:');
console.log('1. Copy your Steam ID from above');
console.log('2. Open server.js');
console.log('3. Find the ADMIN_STEAMIDS array (around line 20)');
console.log('4. Add your Steam ID like this:');
console.log('   const ADMIN_STEAMIDS = [');
console.log('     \'YOUR_STEAM_ID_HERE\'');
console.log('   ];');
console.log('5. Restart the server');
console.log('\n💡 Or use the console commands without admin access:');
console.log('   addMoney("your_username", 50)');