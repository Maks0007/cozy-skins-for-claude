import {
  abs, clamp, exp, floor, fract, max, mod, picture, shader, sin, size, smoothstep, time, vec4,
} from 'claude-code/shader'

// One pseudo-random number, 0 to 1, for each grid cell
const hash = (x, y, seed) =>
  fract(sin(mod(x, 289) * 12.99 + mod(y, 289) * 78.23 + seed * 37.7) * 4375.85)

// One sheet of snow: at most one flake per cell, kept away from the cell's edges
const flakes = (x, y, cell, speed, radius, seed) => {
  const gx = x / cell + seed * 7.3
  const gy = (y + time * speed) / cell
  const ix = floor(gx)
  const iy = floor(gy)
  const chance = hash(ix, iy, seed)
  const sway = 0.09 * sin(time * 0.7 + chance * 40)
  const cx = 0.3 + 0.4 * hash(ix, iy, seed + 1) + sway
  const cy = 0.25 + 0.5 * hash(ix, iy, seed + 2)
  const ex = (gx - ix - cx) * cell
  const ey = (gy - iy - cy) * cell
  const r = radius * (0.6 + 0.4 * chance)
  return step01(chance) * smoothstep(r * r, r * r * 0.15, ex * ex + ey * ey)
}
// Leaves about a third of the cells empty
const step01 = chance => smoothstep(0.3, 0.32, chance)

const snow = picture(p => {
  // Points, y up, to the drawing's 1600 x 1000 units, y down (see scene.js)
  const scale = max(size.x / 1600, size.y / 1000)
  const sx = (p.point.x - size.x * 0.5) / scale + 800
  const sy = 500 - (p.point.y - size.y * 0.5) / scale

  // Garland light: each bulb swells and fades slowly
  let red = 0
  let green = 0
  let blue = 0
  if (sy < 260) {
    const spacing = 1600 / 30
    const near = floor(sx / spacing)
    for (let k = -1; k <= 1; k++) {
      const i = near + k
      const bx = (i + 0.5) * spacing
      const u = fract(bx / 320)
      const by = 117 + 184 * u * (1 - u)
      const ex = sx - bx
      const ey = sy - by
      const pulse = 0.5 + 0.5 * sin(time * 1.1 + i * 2.4)
      const light = exp((ex * ex + ey * ey) * -0.0022) * (0.12 + 0.5 * pulse)
      const kind = mod(i, 4)
      const isRed = 1 - clamp(abs(kind - 0), 0, 1)
      const isGold = 1 - clamp(abs(kind - 1), 0, 1)
      const isGreen = 1 - clamp(abs(kind - 2), 0, 1)
      const isBlue = 1 - clamp(abs(kind - 3), 0, 1)
      red += light * (isRed + isGold + 0.37 * isGreen + 0.42 * isBlue)
      green += light * (0.35 * isRed + 0.78 * isGold + 0.82 * isGreen + 0.72 * isBlue)
      blue += light * (0.31 * isRed + 0.34 * isGold + 0.54 * isGreen + isBlue)
    }
  }

  // Firelight in the windows of the house
  const hx = sx - 1360
  const hy = sy - 768
  const fire = exp((hx * hx + hy * hy * 1.6) * -0.00016) * (0.2 + 0.05 * sin(time * 2.1) + 0.03 * sin(time * 3.7))
  red += fire
  green += fire * 0.7
  blue += fire * 0.32

  const white = clamp(
    0.4 * flakes(p.point.x, p.point.y, 46, 16, 1.6, 1) +
      0.6 * flakes(p.point.x, p.point.y, 84, 27, 2.6, 4) +
      0.8 * flakes(p.point.x, p.point.y, 150, 42, 4.2, 8),
    0,
    0.85,
  )

  // Premultiplied: lights first, then snow over them
  const rest = 1 - white
  const r = clamp(red, 0, 1) * rest + white
  const g = clamp(green, 0, 1) * rest + white
  const b = clamp(blue, 0, 1) * rest + white
  return vec4(r, g, b, max(r, max(g, b)))
})

export default shader({ fps: 30, passes: [snow] })
