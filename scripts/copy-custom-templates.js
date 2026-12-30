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

const postTemplate = path.join(themeLayout, 'post.pug');
const postTemplateSource = fs.readFileSync(postTemplate, 'utf8');
fs.writeFileSync(
  postTemplate,
  postTemplateSource.replace(
    /#\[=item\.name\]|#\[=display_tag_name\(item\.name\)\]/g,
    "#[=item.name.includes(':') ? item.name.slice(item.name.indexOf(':') + 1) : item.name]"
  ),
  'utf8'
);