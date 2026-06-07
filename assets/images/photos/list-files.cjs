const fs = require('fs');
const path = require('path');
const dir = __dirname;
const mediaExt = new Set(['.jpg', '.jpeg', '.png', '.webp', '.gif', '.mp4', '.webm', '.mov']);
const files = fs.readdirSync(dir)
  .filter((f) => mediaExt.has(path.extname(f).toLowerCase()))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

fs.writeFileSync(path.join(dir, 'manifest.json'), JSON.stringify({ files }, null, 2));

const jsContent = `window.GALLERY_FILES = ${JSON.stringify(files, null, 2)};\n`;
fs.writeFileSync(path.join(dir, 'gallery-files.js'), jsContent);

console.log('Updated manifest.json and gallery-files.js with', files.length, 'files');
