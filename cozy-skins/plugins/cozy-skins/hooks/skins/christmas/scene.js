// The still picture. It is complete by itself: people with Reduce Motion on see only this.
// The drawing is 1600 x 1000. snow.ts repeats the garland's numbers, so change both together.
const W = 1600
const H = 1000
const BULBS = 30
const BULB_COLORS = ['#ff5a4f', '#ffc857', '#5fd08a', '#6cb8ff']

const r = n => Math.round(n * 10) / 10

// The same picture on every start, so no Math.random
function randomFrom(seed) {
  let s = seed
  return () => {
    s = (s * 16807) % 2147483647
    return s / 2147483647
  }
}

const garlandY = x => {
  const u = (x / 320) % 1
  return 104 + 184 * u * (1 - u)
}

function stars() {
  const rnd = randomFrom(77)
  let out = ''
  for (let i = 0; i < 110; i++) {
    out += `<circle cx="${r(rnd() * W)}" cy="${r(rnd() * 560)}" r="${r(0.7 + rnd() * 1.3)}" opacity="${r(0.3 + rnd() * 0.6)}"/>`
  }
  return `<g fill="#f4f1df">${out}</g>`
}

function fir(x, base, h, body, snow) {
  let out = `<rect x="${r(x - h * 0.03)}" y="${r(base - h * 0.1)}" width="${r(h * 0.06)}" height="${r(h * 0.12)}" fill="#2a1d18"/>`
  for (let i = 0; i < 4; i++) {
    const top = base - h + i * h * 0.2
    const bottom = top + h * 0.33
    const half = h * (0.13 + i * 0.065)
    const mid = (top + bottom) / 2
    out += `<path fill="${body}" d="M${r(x)} ${r(top)}L${r(x + half)} ${r(bottom)}Q${r(x)} ${r(bottom + h * 0.05)} ${r(x - half)} ${r(bottom)}Z"/>`
    out += `<path fill="${snow}" d="M${r(x)} ${r(top)}L${r(x + half * 0.5)} ${r(mid)}L${r(x + half * 0.2)} ${r(mid - h * 0.025)}L${r(x)} ${r(mid + h * 0.02)}L${r(x - half * 0.24)} ${r(mid - h * 0.02)}L${r(x - half * 0.5)} ${r(mid)}Z"/>`
  }
  return out
}

function forest(seed, count, base, low, high, body, snow, clearing = [0, 0]) {
  const rnd = randomFrom(seed)
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = ((i + 0.2 + rnd() * 0.6) * W) / count
    const height = low + rnd() * (high - low)
    if (x > clearing[0] && x < clearing[1]) continue
    out += fir(x, base(x), height, body, snow)
  }
  return out
}

function house() {
  return (
    '<g transform="translate(1290 742)">' +
    '<rect x="92" y="-88" width="20" height="52" fill="#4a2f2a"/><rect x="88" y="-94" width="28" height="10" rx="4" fill="#dcebf0"/>' +
    '<rect x="0" y="-10" width="140" height="82" fill="#5b3529"/>' +
    '<path d="M-16 -6L70 -74L156 -6Z" fill="#dcebf0"/><path d="M-4 -4L70 -60L144 -4Z" fill="#3c241e"/>' +
    '<g fill="#ffd27a"><rect x="18" y="12" width="30" height="28" rx="2"/><rect x="92" y="12" width="30" height="28" rx="2"/><circle cx="70" cy="-26" r="9"/></g>' +
    '<g stroke="#5b3529" stroke-width="3"><path d="M33 12V40M18 26H48M107 12V40M92 26H122"/></g>' +
    '<rect x="58" y="22" width="24" height="50" rx="2" fill="#8c2a2c"/>' +
    '<circle cx="70" cy="38" r="7" fill="none" stroke="#4f9a68" stroke-width="4"/>' +
    '</g>'
  )
}

function garland() {
  let wire = `M0 ${r(garlandY(0))}`
  for (let x = 16; x <= W; x += 16) wire += `L${x} ${r(garlandY(x))}`
  let bulbs = ''
  for (let i = 0; i < BULBS; i++) {
    const x = ((i + 0.5) * W) / BULBS
    const y = garlandY(x) + 13
    const color = BULB_COLORS[i % 4]
    bulbs +=
      `<circle cx="${r(x)}" cy="${r(y)}" r="20" fill="${color}" opacity="0.16"/>` +
      `<rect x="${r(x - 3.5)}" y="${r(y - 14)}" width="7" height="7" rx="1.5" fill="#23483a"/>` +
      `<ellipse cx="${r(x)}" cy="${r(y)}" rx="6.5" ry="9" fill="${color}"/>` +
      `<ellipse cx="${r(x - 2)}" cy="${r(y - 3)}" rx="1.6" ry="2.6" fill="#ffffff" opacity="0.7"/>`
  }
  return `<path d="${wire}" fill="none" stroke="#1f4d3b" stroke-width="4"/>${bulbs}`
}

const farHill = x => 742 + 34 * Math.sin(x / 210 + 1)
const nearHill = x => 838 + 40 * Math.sin(x / 300 + 3.4)

function hill(f, fill) {
  let d = `M0 ${H}`
  for (let x = 0; x <= W; x += 40) d += `L${x} ${r(f(x))}`
  return `<path fill="${fill}" d="${d}L${W} ${H}Z"/>`
}

export const CHRISTMAS_SCENE =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">` +
  '<defs>' +
  '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07131f"/><stop offset="0.5" stop-color="#10323d"/><stop offset="0.78" stop-color="#2f6266"/></linearGradient>' +
  '<linearGradient id="far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb4bf"/><stop offset="0.6" stop-color="#5b8792"/></linearGradient>' +
  '<linearGradient id="near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c6d0"/><stop offset="1" stop-color="#35586a"/></linearGradient>' +
  '<radialGradient id="halo"><stop offset="0" stop-color="#fff3cf" stop-opacity="0.45"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient>' +
  '</defs>' +
  `<rect width="${W}" height="${H}" fill="url(#sky)"/>` +
  stars() +
  '<circle cx="1330" cy="300" r="150" fill="url(#halo)"/><circle cx="1330" cy="300" r="46" fill="#fbf0d0"/>' +
  forest(11, 24, x => farHill(x) + 14, 70, 130, '#1b4546', '#5f8d94') +
  hill(farHill, 'url(#far)') +
  house() +
  forest(29, 11, x => nearHill(x) + 16, 150, 250, '#0f3a2e', '#c3d8df', [1230, 1470]) +
  hill(nearHill, 'url(#near)') +
  garland() +
  '</svg>'
