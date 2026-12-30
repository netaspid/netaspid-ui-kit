import { createPattern } from './patterns/Pattern'
import { ColorRampView } from './patterns/views/ColorRamp'

export type { ColorRampProps } from './patterns/views/ColorRamp'

/** Tone scale. */
export const ColorRamp = createPattern(ColorRampView)
