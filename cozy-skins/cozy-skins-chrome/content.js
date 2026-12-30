// Puts the chosen skin on claude.ai. It only adds a picture behind the page and
// marks for the stylesheet: it doesn't read messages, move anything or use the network.
;(() => {
  const SKINS = globalThis.COZY_SKINS
  const DEFAULTS = { skin: 'christmas', snow: true }
  // Sign-in, permission and payment pages always keep their own look
  const PLAIN_PAGES = /^\/(login|logout|signup|magic-link|sso|oauth|verify|onboarding|upgrade|download)(\/|$)/
  // The picture shows in full on the start page and in chats. Elsewhere it is dimmed, so that lists stay readable
  const pageKind = path => (/^\/new\/?$/.test(path) ? 'home' : /^\/chat\//.test(path) ? 'chat' : 'dim')

  const root = document.documentElement
  const stillOnly = matchMedia('(prefers-reduced-motion: reduce)')
  let settings = null
  let backdrop = null
  let stop = null

  function removeBackdrop() {
    stop?.()
    stop = null
    backdrop?.remove()
    backdrop = null
  }

  function addBackdrop(skin) {
    removeBackdrop()
    backdrop = document.createElement('cozy-backdrop')
    backdrop.setAttribute('aria-hidden', 'true')
    const shadow = backdrop.attachShadow({ mode: 'closed' })
    const picture = new DOMParser().parseFromString(skin.scene, 'image/svg+xml').documentElement
    const canvas = document.createElement('canvas')
    for (const layer of [picture, canvas]) {
      Object.assign(layer.style, { position: 'absolute', inset: '0', width: '100%', height: '100%' })
      shadow.append(layer)
    }
    root.append(backdrop)
    if (!stillOnly.matches) stop = skin.animate(canvas, { snow: settings.snow })
  }

  // The page's large wrappers have solid backgrounds that would hide the picture
  function clearWrappers() {
    const inner = document.querySelectorAll('main, [data-autoscroll-container], [data-chat-input-container]')
    for (const start of inner) {
      for (let el = start; el && el !== root; el = el.parentElement) {
        if (el.hasAttribute('data-cozy-clear')) continue
        // A dialog or side panel with a chat in it keeps its background
        if (el.matches('[role="dialog"], aside')) break
        el.setAttribute('data-cozy-clear', '')
      }
    }
  }

  function refresh() {
    if (!settings) return
    const path = location.pathname
    const name = Object.hasOwn(SKINS, settings.skin) && !PLAIN_PAGES.test(path) ? settings.skin : null
    if (!name) {
      if (root.hasAttribute('data-cozy-skin')) {
        root.removeAttribute('data-cozy-skin')
        root.removeAttribute('data-cozy-page')
        for (const el of document.querySelectorAll('[data-cozy-clear]')) el.removeAttribute('data-cozy-clear')
      }
      removeBackdrop()
      return
    }
    const page = pageKind(path)
    if (root.getAttribute('data-cozy-page') !== page) root.setAttribute('data-cozy-page', page)
    if (root.getAttribute('data-cozy-skin') !== name) root.setAttribute('data-cozy-skin', name)
    if (!backdrop?.isConnected) addBackdrop(SKINS[name])
    clearWrappers()
  }

  // The site swaps pages without reloading, so look again after changes, at most 4 times a second
  let waiting = false
  const refreshSoon = () => {
    if (waiting) return
    waiting = true
    setTimeout(() => {
      waiting = false
      refresh()
    }, 250)
  }

  chrome.storage.local.get(DEFAULTS).then(saved => {
    settings = saved
    refresh()
    new MutationObserver(refreshSoon).observe(root, { childList: true, subtree: true })
  })
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !settings) return
    for (const key of Object.keys(DEFAULTS)) {
      if (changes[key]) settings[key] = changes[key].newValue ?? DEFAULTS[key]
    }
    removeBackdrop()
    refresh()
  })
  stillOnly.addEventListener('change', () => {
    removeBackdrop()
    refresh()
  })
})()
