// Copies the game files from the repo root into mobile/www (the Capacitor web folder).
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(__dirname, 'www');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const f of ['index.html', 'manifest.webmanifest']) fs.copyFileSync(path.join(root, f), path.join(out, f));
for (const d of ['lib', 'icons']) fs.cpSync(path.join(root, d), path.join(out, d), { recursive: true });
console.log('game files copied to mobile/www');
