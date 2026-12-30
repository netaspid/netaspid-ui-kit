import { createPattern } from './patterns/Pattern'
import { ColorVariantView } from './patterns/views/ColorVariant'

export type { ColorVariantProps } from './patterns/views/ColorVariant'

/** Colour of goods. */
export const ColorVariant = createPattern(ColorVariantView)
