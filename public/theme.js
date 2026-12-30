;(function () {
  var root = document.documentElement
  var system = matchMedia('(prefers-color-scheme: dark)')

  function saved() {
    try {
      return localStorage.getItem('theme')
    } catch {
      return null
    }
  }

  function apply() {
    var theme = saved()
    if (theme !== 'claro' && theme !== 'escuro') theme = system.matches ? 'escuro' : 'claro'
    root.dataset.theme = theme
  }

  apply()
  system.addEventListener('change', apply)
})()
