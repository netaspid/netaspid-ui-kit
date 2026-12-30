import { createPattern } from './patterns/Pattern'
import { CourierProjectionView } from './patterns/views/CourierProjection'

export type { CourierProjectionProps } from './patterns/views/CourierProjection'

/** Period forecast / Courier delivery. */
export const CourierProjection = createPattern(CourierProjectionView)
