// scripts/tag-groups.js
const TAG_GROUPS = {
  author:  { label: '作者', order: 1 },
  mention: { label: '提及', order: 2 },
  object:  { label: '事物', order: 3 },
  time:    { label: '时间', order: 4 },
  type:    { label: '种类', order: 5 }
};

hexo.extend.filter.register('template_locals', function (locals) {
  const tags = this.locals.get('tags').toArray();

  const grouped = {};
  const others = [];

  tags.forEach(tag => {
    const idx = tag.name.indexOf(':');
    const item = {
      name: idx === -1 ? tag.name : tag.name.slice(idx + 1),
      path: tag.path,
      length: tag.length || 1
    };

    if (idx === -1) {
      others.push(item);
      return;
    }

    const prefix = tag.name.slice(0, idx);
    if (!grouped[prefix]) grouped[prefix] = [];
    grouped[prefix].push(item);
  });

  const result = Object.keys(TAG_GROUPS)
    .filter(prefix => grouped[prefix] && grouped[prefix].length > 0)
    .sort((a, b) => TAG_GROUPS[a].order - TAG_GROUPS[b].order)
    .map(prefix => ({
      label: TAG_GROUPS[prefix].label,
      tags: grouped[prefix].sort((a, b) => a.name.localeCompare(b.name))
    }));

  if (others.length > 0) {
    result.push({
      label: '其他',
      tags: others.sort((a, b) => a.name.localeCompare(b.name))
    });
  }

  locals.tag_groups = result;

  // 处理标签归档页标题：把 author:Black-Pap 变成 Black-Pap
  if (locals.page && locals.page.tag) {
    const rawTag = typeof locals.page.tag === 'string' ? locals.page.tag : locals.page.tag.name;
    if (rawTag && rawTag.includes(':')) {
      const cleanName = rawTag.slice(rawTag.indexOf(':') + 1);
      locals.page.tag = cleanName;
      if (locals.page.title) {
        locals.page.title = cleanName;
      }
    }
  }

  return locals;
});