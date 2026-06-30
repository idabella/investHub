const fs = require('fs');
const path = require('path');

const source = path.join(__dirname, '../public/logoicon.png');
const favicon = path.join(__dirname, '../public/favicon.ico');

if (!fs.existsSync(source)) {
  console.warn('[sync-favicon] logoicon.png not found, skipping.');
  process.exit(0);
}

fs.copyFileSync(source, favicon);
console.log('[sync-favicon] Synced logoicon.png to favicon.ico');
