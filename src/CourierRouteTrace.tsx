import { createPattern } from './patterns/Pattern'
import { CourierRouteTraceView } from './patterns/views/CourierRouteTrace'

export type { CourierRouteTraceProps } from './patterns/views/CourierRouteTrace'

/** Map / Courier delivery. */
export const CourierRouteTrace = createPattern(CourierRouteTraceView)
