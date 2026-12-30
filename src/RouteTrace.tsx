import { createPattern } from './patterns/Pattern'
import { RouteTraceView } from './patterns/views/RouteTrace'

export type { RouteTraceProps } from './patterns/views/RouteTrace'

/** Package route. */
export const RouteTrace = createPattern(RouteTraceView)
