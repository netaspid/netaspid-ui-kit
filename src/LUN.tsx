import { createPattern } from './patterns/Pattern'
import { LUNView } from './patterns/views/LUN'

export type { LUNProps } from './patterns/views/LUN'

/** Logical disk. */
export const LUN = createPattern(LUNView)
