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

hexo.extend.filter.register('template_locals', ({ page }) => {
  page.mathjax ??= page.content?.includes('class="math-tex"')
})
