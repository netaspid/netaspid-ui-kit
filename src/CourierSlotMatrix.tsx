import { createPattern } from './patterns/Pattern'
import { CourierSlotMatrixView } from './patterns/views/CourierSlotMatrix'

export type { CourierSlotMatrixProps } from './patterns/views/CourierSlotMatrix'

/** Placement / Courier delivery. */
export const CourierSlotMatrix = createPattern(CourierSlotMatrixView)
