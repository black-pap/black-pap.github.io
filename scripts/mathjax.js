'use strict'

// 在 Marked 处理强调、反斜杠和换行之前保留 TeX。代码块和行内代码仍交给 Marked。
const display = /^(?:\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\])/
const inline = /^(?:\$(?![\s$])(?:\\[^\n]|[^$\\\n])+(?<!\s)\$(?!\d)|\\\([^\n]+?\\\))/

hexo.extend.filter.register('marked:extensions', extensions => {
  const escape = hexo.extend.helper.get('escape_html')
  const escapeTeX = raw => {
    const text = escape(raw)
    // Hexo 8 会先把 {{...}} 换成占位符。还原后让 Nunjucks 保留嵌套的 TeX 花括号。
    return raw.includes('<!--swig\uFFFC') ? `{% raw %}${text}{% endraw %}` : text
  }

  extensions.push({
    name: 'texBlock',
    level: 'block',
    start(src) {
      const index = src.search(/\n(?:\$\$|\\\[)/)
      return index < 0 ? -1 : index + 1
    },
    tokenizer(src) {
      const raw = display.exec(src)?.[0]
      if (raw && /^[ \t]*(?:\n|$)/.test(src.slice(raw.length))) return { type: 'texBlock', raw }
    },
    renderer({ raw }) {
      return `<div class="math-tex">${escapeTeX(raw)}</div>\n`
    }
  }, {
    name: 'texInline',
    level: 'inline',
    start: src => src.search(/\$|\\\(|\\\[/),
    tokenizer(src) {
      const raw = inline.exec(src)?.[0] || display.exec(src)?.[0]
      if (raw) return { type: 'texInline', raw }
    },
    renderer({ raw }) {
      return `<span class="math-tex">${escapeTeX(raw)}</span>`
    }
  })
})

// Butterfly 5.7.3 的 per_page 只覆盖文章和普通页面，列表页也启用同一加载器。
hexo.extend.filter.register('template_locals', ({ page, theme }) => {
  if (theme.math.use === 'mathjax' && theme.math.per_page) page.mathjax = true
})

// 首页、归档等没有 #article-container，避免主题的 MathJax 加载器提前退出。
hexo.extend.filter.register('after_render:html', (html, { page }) => {
  if (!page.mathjax) return
  return html.replace("const article = document.getElementById('article-container')", '$& || document.body')
})
