document.querySelectorAll('.editor-qq').forEach(number => {
  const button = number.nextElementSibling
  let reset
  button.hidden = false
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(number.textContent)
      button.textContent = '已复制'
    } catch {
      window.getSelection().selectAllChildren(number)
      button.textContent = '请手动复制'
    }
    clearTimeout(reset)
    reset = setTimeout(() => { button.textContent = '复制' }, 2000)
  })
})
