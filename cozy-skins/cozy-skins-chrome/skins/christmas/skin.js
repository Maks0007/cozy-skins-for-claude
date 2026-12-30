// The moving part of the Christmas skin: snow, blinking garland, firelight in the windows.
// The colors and frames are in skin.css, the still picture is in scene.js.
globalThis.COZY_SKINS = {
  ...globalThis.COZY_SKINS,
  christmas: { scene: globalThis.COZY_CHRISTMAS_SCENE, animate: animateChristmas },
}

function animateChristmas(canvas, { snow }) {
  const W = 1600
  const H = 1000
  const FPS = 30
  const BULBS = 30
  const BULB_COLORS = ['255,90,79', '255,200,87', '95,208,138', '108,184,255']
  const ctx = canvas.getContext('2d')
  let width = 0
  let height = 0
  let flakes = []
  let frame = 0
  let last = 0

  // A soft round light, drawn once and then stamped
  const glow = rgb => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')
    const fill = g.createRadialGradient(64, 64, 0, 64, 64, 64)
    fill.addColorStop(0, `rgba(${rgb},0.85)`)
    fill.addColorStop(0.35, `rgba(${rgb},0.3)`)
    fill.addColorStop(1, `rgba(${rgb},0)`)
    g.fillStyle = fill
    g.fillRect(0, 0, 128, 128)
    return c
  }
  const bulbGlow = BULB_COLORS.map(glow)
  const fireGlow = glow('255,190,90')

  const makeFlake = () => {
    const near = Math.random() ** 2
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + near * 2.6,
      speed: 14 + near * 32,
      alpha: 0.35 + near * 0.45,
      phase: Math.random() * 6.28,
    }
  }

  const resize = () => {
    width = innerWidth
    height = innerHeight
    const ratio = Math.min(devicePixelRatio || 1, 1.5)
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    const count = snow ? Math.min(220, Math.round((width * height) / 9000)) : 0
    flakes = Array.from({ length: count }, makeFlake)
  }

  const draw = now => {
    frame = requestAnimationFrame(draw)
    if (now - last < 1000 / FPS - 2) return
    const dt = Math.min((now - last) / 1000, 0.1)
    last = now
    const t = now / 1000
    ctx.clearRect(0, 0, width, height)

    // The drawing covers the window like preserveAspectRatio="xMidYMid slice"
    const scale = Math.max(width / W, height / H)
    const px = x => (x - W / 2) * scale + width / 2
    const py = y => (y - H / 2) * scale + height / 2
    const stamp = (image, x, y, size, alpha) => {
      const s = size * scale
      ctx.globalAlpha = alpha
      ctx.drawImage(image, px(x) - s / 2, py(y) - s / 2, s, s)
    }
    for (let i = 0; i < BULBS; i++) {
      const x = ((i + 0.5) * W) / BULBS
      const u = (x / 320) % 1
      const y = 117 + 184 * u * (1 - u)
      stamp(bulbGlow[i % 4], x, y, 96, 0.12 + 0.6 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 2.4)))
    }
    stamp(fireGlow, 1360, 768, 300, 0.3 + 0.06 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 3.7))

    ctx.fillStyle = '#fff'
    for (const f of flakes) {
      f.y += f.speed * dt
      f.x += Math.sin(t * 0.7 + f.phase) * 6 * dt
      if (f.y > height + 5) {
        f.y = -5
        f.x = Math.random() * width
      }
      ctx.globalAlpha = f.alpha
      ctx.beginPath()
      ctx.arc(f.x, f.y, f.r, 0, 6.2832)
      ctx.fill()
    }
    ctx.globalAlpha = 1
  }

  resize()
  addEventListener('resize', resize)
  frame = requestAnimationFrame(draw)
  return () => {
    cancelAnimationFrame(frame)
    removeEventListener('resize', resize)
  }
}
