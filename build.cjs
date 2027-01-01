// Rebuild the offline Studio with Node.js. No network or npm packages required.
const fs = require('node:fs');
const path = require('node:path');
const read = (file, encoding = 'utf8') => fs.readFileSync(path.join(__dirname, file), encoding);
const catalog = JSON.parse(read('studio/catalog.json'));
const ids = new Set();
const designs = catalog.map(entry => {
  const id = entry.id;
  if (!/^CS-\d{3,}$/.test(id) || ids.has(id) || entry.points.length < 3) {
    throw new Error('Invalid sticker or cut line for ' + id);
  }
  ids.add(id);
  return {
    ...entry,
    jpeg: read('artwork/' + id + '.jpg', 'base64'),
    thumb: read('gallery/previews/' + id + '.webp', 'base64')
  };
});
const parts = {
  COVER: read('gallery/cover.png', 'base64'),
  THEME: read('studio/theme.css'),
  PDF_LIB: read('studio/vendor/pdf-lib.min.js'),
  LAYOUT: read('studio/layout.js'),
  INTERFACE: read('studio/interface.js'),
  CATALOG: JSON.stringify(designs).replace(/<\/script/gi, '<\\/script')
};
const output = read('studio/template.html').replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
  if (!Object.hasOwn(parts, key)) throw new Error('Unknown template key ' + key);
  return parts[key];
});
fs.writeFileSync(path.join(__dirname, 'Sticker-Studio.html'), output);
console.log('Built Sticker-Studio.html with ' + designs.length + ' stickers.');

