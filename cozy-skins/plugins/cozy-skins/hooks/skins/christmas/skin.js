import { CHRISTMAS_COLORS } from './colors.js'
import { CHRISTMAS_SCENE } from './scene.js'

const CREAM = '#f6ecd8'
const GOLD = '#e9bf6a'

export const christmasLook = {
  overrideColorScheme: 'dark',
  colors: CHRISTMAS_COLORS,
  backdrop: {
    scene: 'christmas',
    glass: { blur: 14, tint: '#0c2620', opacity: 0.78 },
  },
  style: {
    Text: { fontFamily: ['serif'], fontSize: 16, lineHeight: 25 },
    Heading: { fontFamily: ['serif'], fontWeight: 'bold', color: GOLD },
    // Red wrapping paper with a gold edge
    UserMessage: {
      backgroundColor: '#9c232c',
      color: '#fff6e6',
      borderColor: GOLD,
      borderWidth: 2,
      radius: [18, 18, 4, 18],
      paddingX: 16,
      paddingY: 11,
      shadow: { y: 3, blur: 12, color: 'rgba(0, 0, 0, 0.35)' },
    },
    // Fir green card
    AssistantMessage: {
      backgroundColor: '#12382e',
      color: CREAM,
      borderColor: '#3d7a60',
      borderWidth: 1,
      radius: 14,
      paddingX: 18,
      paddingY: 13,
    },
    ToolUse: {
      backgroundColor: '#0c2720',
      color: '#dccb9f',
      borderColor: '#2b5746',
      borderWidth: 1,
      radius: 10,
      paddingX: 10,
      paddingY: 5,
    },
  },
}

export function drawChristmas($, e) {
  const { Shader, Svg } = $.ui.resolve(e)
  return Shader({
    module: './snow.ts',
    children: [
      Svg({
        source: CHRISTMAS_SCENE,
        alt: 'A snowy night with fir trees, a small house with lit windows and a string of lights',
      }),
    ],
  })
}
