const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const themeLayout = path.join(root, 'node_modules', 'hexo-theme-butterfly', 'layout');
const templates = [
  ['custom/tags.pug', 'includes/page/tags.pug'],
  ['custom/card_tags.pug', 'includes/widget/card_tags.pug']
];

templates.forEach(([source, destination]) => {
  fs.copyFileSync(
    path.join(root, source),
    path.join(themeLayout, destination)
  );
});