const fs = require('fs');
const path = require('path');

const source = path.join(__dirname, '../node_modules/flag-icons/flags');
const target = path.join(__dirname, '../public/flags');

if (!fs.existsSync(source)) {
  console.warn('[sync-flag-icons] flag-icons package not found, skipping.');
  process.exit(0);
}

fs.rmSync(target, { recursive: true, force: true });
fs.cpSync(source, target, { recursive: true });
console.log('[sync-flag-icons] Copied flag SVG assets to public/flags');
