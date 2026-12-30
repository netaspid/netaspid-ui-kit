import { createPattern } from './patterns/Pattern'
import { FulfillSlotMatrixView } from './patterns/views/FulfillSlotMatrix'

export type { FulfillSlotMatrixProps } from './patterns/views/FulfillSlotMatrix'

/** Placement / Warehouse and equipment. */
export const FulfillSlotMatrix = createPattern(FulfillSlotMatrixView)
