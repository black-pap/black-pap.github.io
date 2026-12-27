'use strict'

const fullUrl = path => hexo.extend.helper.get('full_url_for').call(hexo, path)
const urls = new Set()

hexo.extend.filter.register('before_generate', () => urls.clear())

hexo.extend.filter.register('template_locals', locals => {
  const { config, page, theme } = locals
  const name = config.title
  if (page.type === '404') {
    page.noindex = true
    page.title = '页面未找到'
    page.description = `你访问的页面不存在，请返回 ${name} 首页或浏览文章归档。`
  } else if (page.archive) {
    const year = page.year ? `${page.year}年` : ''
    const month = page.month ? `${Number(page.month)}月` : ''
    page.description = `按时间浏览 ${name} ${year}${month}发布的文章，回顾校园 OI 故事与机房见闻。`
  } else if (page.tag || page.category) {
    const type = page.tag ? '标签' : '分类'
    const topic = page.tag || page.category
    page.title = `${type}：${topic}`
    page.description = `浏览 ${name}「${topic}」${type}下的全部文章。`
  }

  // Butterfly 仅为首页和文章生成 JSON-LD，其他页面跳过空的 script 标签。
  if (!page.__post && !(page.__index && page.current === 1)) {
    locals.theme = { ...theme, structured_data: false }
  }
  if (!page.noindex && page.sitemap !== false) urls.add(fullUrl(locals.path))
})

hexo.extend.filter.register('after_render:html', (html, { page }) => {
  if (page.noindex) return html.replace('</head>', '<meta name="robots" content="noindex,follow"></head>')
})

// 使用实际生成页面的规范网址，避免把静态资源、404 和重复的 index.html 提交给搜索引擎。
hexo.extend.filter.register('after_generate', () => {
  const entries = [...urls].sort().map(url => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`)
  hexo.route.set('sitemap.xml', [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>\n'
  ].join('\n'))
  hexo.route.set('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${fullUrl('sitemap.xml')}\n`)
})
