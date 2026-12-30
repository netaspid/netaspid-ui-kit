import { createPattern } from './patterns/Pattern'
import { ReturnsRouteTraceView } from './patterns/views/ReturnsRouteTrace'

export type { ReturnsRouteTraceProps } from './patterns/views/ReturnsRouteTrace'

/** Map / Reverse logistics. */
export const ReturnsRouteTrace = createPattern(ReturnsRouteTraceView)
