import { createPattern } from './patterns/Pattern'
import { CourierShareView } from './patterns/views/CourierShare'

export type { CourierShareProps } from './patterns/views/CourierShare'

/** Metric breakdown / Courier delivery. */
export const CourierShare = createPattern(CourierShareView)
