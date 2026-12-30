import { createPattern } from './patterns/Pattern'
import { RailSlotMatrixView } from './patterns/views/RailSlotMatrix'

export type { RailSlotMatrixProps } from './patterns/views/RailSlotMatrix'

/** Placement / The railway. */
export const RailSlotMatrix = createPattern(RailSlotMatrixView)
