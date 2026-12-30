import { createPattern } from './patterns/Pattern'
import { CourierSelectionTotalView } from './patterns/views/CourierSelectionTotal'

export type { CourierSelectionTotalProps } from './patterns/views/CourierSelectionTotal'

/** Selection total / Courier delivery. */
export const CourierSelectionTotal = createPattern(CourierSelectionTotalView)
