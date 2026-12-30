import { createPattern } from './patterns/Pattern'
import { FieldRouteTraceView } from './patterns/views/FieldRouteTrace'

export type { FieldRouteTraceProps } from './patterns/views/FieldRouteTrace'

/** Map / On-site service. */
export const FieldRouteTrace = createPattern(FieldRouteTraceView)
