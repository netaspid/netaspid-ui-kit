import { createPattern } from './patterns/Pattern'
import { MoveRouteTraceView } from './patterns/views/MoveRouteTrace'

export type { MoveRouteTraceProps } from './patterns/views/MoveRouteTrace'

/** Map / Relocations. */
export const MoveRouteTrace = createPattern(MoveRouteTraceView)
