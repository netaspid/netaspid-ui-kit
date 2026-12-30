import { createPattern } from './patterns/Pattern'
import { MoveRouteStopsView } from './patterns/views/MoveRouteStops'

export type { MoveRouteStopsProps } from './patterns/views/MoveRouteStops'

/** Pathway / Relocations. */
export const MoveRouteStops = createPattern(MoveRouteStopsView)
