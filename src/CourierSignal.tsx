import { createPattern } from './patterns/Pattern'
import { CourierSignalView } from './patterns/views/CourierSignal'

export type { CourierSignalProps } from './patterns/views/CourierSignal'

/** Analytics dashboard / Courier delivery. */
export const CourierSignal = createPattern(CourierSignalView)
