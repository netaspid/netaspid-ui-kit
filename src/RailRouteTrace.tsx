import { createPattern } from './patterns/Pattern'
import { RailRouteTraceView } from './patterns/views/RailRouteTrace'

export type { RailRouteTraceProps } from './patterns/views/RailRouteTrace'

/** Map / The railway. */
export const RailRouteTrace = createPattern(RailRouteTraceView)
