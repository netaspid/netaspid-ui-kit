import { createPattern } from './patterns/Pattern'
import { ColorSwatchView } from './patterns/views/ColorSwatch'

export type { ColorSwatchProps } from './patterns/views/ColorSwatch'

/** Color pattern. */
export const ColorSwatch = createPattern(ColorSwatchView)
