import { createPattern } from './patterns/Pattern'
import { SlotMatrixView } from './patterns/views/SlotMatrix'

export type { SlotMatrixProps } from './patterns/views/SlotMatrix'

/** Address grid. */
export const SlotMatrix = createPattern(SlotMatrixView)
