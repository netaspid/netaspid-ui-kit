import { createPattern } from './patterns/Pattern'
import { FleetRouteTraceView } from './patterns/views/FleetRouteTrace'

export type { FleetRouteTraceProps } from './patterns/views/FleetRouteTrace'

/** Map / Fleet management. */
export const FleetRouteTrace = createPattern(FleetRouteTraceView)
