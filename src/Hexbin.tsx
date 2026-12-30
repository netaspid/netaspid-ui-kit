import { createPattern } from './patterns/Pattern'
import { HexbinView } from './patterns/views/Hexbin'

export type { HexbinProps } from './patterns/views/Hexbin'

/** Hexagonal density. */
export const Hexbin = createPattern(HexbinView)
