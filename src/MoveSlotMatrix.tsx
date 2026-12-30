import { createPattern } from './patterns/Pattern'
import { MoveSlotMatrixView } from './patterns/views/MoveSlotMatrix'

export type { MoveSlotMatrixProps } from './patterns/views/MoveSlotMatrix'

/** Placement / Relocations. */
export const MoveSlotMatrix = createPattern(MoveSlotMatrixView)
