import { createPattern } from './patterns/Pattern'
import { ReturnsSlotMatrixView } from './patterns/views/ReturnsSlotMatrix'

export type { ReturnsSlotMatrixProps } from './patterns/views/ReturnsSlotMatrix'

/** Placement / Reverse logistics. */
export const ReturnsSlotMatrix = createPattern(ReturnsSlotMatrixView)
