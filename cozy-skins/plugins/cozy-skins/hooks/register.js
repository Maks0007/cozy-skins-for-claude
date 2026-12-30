import { christmasLook, drawChristmas } from './skins/christmas/skin.js'

// To add a skin: make a folder in skins/, then add it here and in the Backdrop hook.
const SKINS = {
  christmas: { title: 'Christmas', look: christmasLook },
}
const DEFAULT_SKIN = 'christmas'
const STORE_KEY = 'skin'

const has = name => Object.hasOwn(SKINS, name)

async function wear($, name) {
  const { look } = SKINS[name]
  try {
    await $.theme.set(look)
  } catch (error) {
    // Claude Code before 2.1.329 refuses `style`: keep the rest of the skin
    $.ui.log('Message fonts and frames are off: ' + error.message)
    const { style, ...rest } = look
    await $.theme.set(rest)
  }
}

export function register(on) {
  on('session.start', async ($, e, next) => {
    try {
      const saved = (await $.store.get(STORE_KEY)) ?? DEFAULT_SKIN
      if (has(saved)) await wear($, saved)
    } catch (error) {
      $.ui.log('The skin did not load: ' + error.message)
    }
    try {
      await $.command.register({
        name: 'skin',
        description: 'Change the look of the Code tab',
        argumentHint: '[' + [...Object.keys(SKINS), 'off'].join(' | ') + ']',
      })
    } catch (error) {
      $.ui.log('/skin is not available: ' + error.message)
    }
    return next(e)
  })

  on('command.run', { command: 'skin' }, async ($, e) => {
    const name = (e.args ?? '').trim().toLowerCase()
    if (name === 'off') {
      await $.store.set(STORE_KEY, 'off')
      await $.theme.clear()
      return { text: 'The skin is off. /skin christmas brings it back.', isTextDisplayOnly: true }
    }
    if (has(name)) {
      await wear($, name)
      await $.store.set(STORE_KEY, name)
      return { text: SKINS[name].title + ' skin is on.', isTextDisplayOnly: true }
    }
    return {
      text: 'Skins: ' + Object.keys(SKINS).join(', ') + '. Use /skin <name>, or /skin off.',
      isTextDisplayOnly: true,
    }
  })

  on('ui.render', { component: 'Backdrop' }, async ($, e, next) => {
    if (e.props.plugin !== $.plugin.name) return next(e)
    if (e.props.scene === 'christmas') return drawChristmas($, e)
    return next(e)
  })
}
