import { createPattern } from './patterns/Pattern'
import { NodePaletteView } from './patterns/views/NodePalette'

export type { NodePaletteProps } from './patterns/views/NodePalette'

/** Palette of knots. */
export const NodePalette = createPattern(NodePaletteView)
