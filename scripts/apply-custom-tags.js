const fs = require('fs');
const path = require('path');

function patchFile(filePath, replacer) {
  if (!fs.existsSync(filePath)) return;
  const original = fs.readFileSync(filePath, 'utf8');
  const updated = replacer(original);
  if (updated !== original) {
    fs.writeFileSync(filePath, updated, 'utf8');
  }
}

hexo.extend.filter.register('before_generate', function () {
  const themeLayout = path.join(hexo.base_dir, 'node_modules', 'hexo-theme-butterfly', 'layout');

  const customTemplates = [
    ['custom/tags.pug', 'includes/page/tags.pug'],
    ['custom/card_tags.pug', 'includes/widget/card_tags.pug']
  ];
  customTemplates.forEach(([source, destination]) => {
    fs.copyFileSync(
      path.join(hexo.base_dir, source),
      path.join(themeLayout, destination)
    );
  });

  // 标签页与侧栏模板由 Hexo Butterfly 原版模板直接渲染。

  // 3. 标签归档页大标题去前缀
  const headerIndex = path.join(themeLayout, 'includes', 'header', 'index.pug');
  patchFile(headerIndex, content =>
    content.replace(/^([ \t]*h1=).*_p\(['"]page\.tag['"]\).*$/gm, '$1 page.tag')
  );

  // 4. 归档卡片标题去前缀
  const archivePug = path.join(themeLayout, 'archive.pug');
  patchFile(archivePug, content =>
    content.replace(/^([ \t]*span=).*_p\(['"]page\.tag['"]\).*$/gm, '$1 page.tag')
  );
});