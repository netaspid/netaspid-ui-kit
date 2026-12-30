import { createPattern } from './patterns/Pattern'
import { MoveSelectionTotalView } from './patterns/views/MoveSelectionTotal'

export type { MoveSelectionTotalProps } from './patterns/views/MoveSelectionTotal'

/** Selection total / Relocations. */
export const MoveSelectionTotal = createPattern(MoveSelectionTotalView)
