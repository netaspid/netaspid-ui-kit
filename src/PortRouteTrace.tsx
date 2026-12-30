import { createPattern } from './patterns/Pattern'
import { PortRouteTraceView } from './patterns/views/PortRouteTrace'

export type { PortRouteTraceProps } from './patterns/views/PortRouteTrace'

/** Map / Maritime logistics. */
export const PortRouteTrace = createPattern(PortRouteTraceView)
