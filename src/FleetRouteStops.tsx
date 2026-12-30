import { createPattern } from './patterns/Pattern'
import { FleetRouteStopsView } from './patterns/views/FleetRouteStops'

export type { FleetRouteStopsProps } from './patterns/views/FleetRouteStops'

/** Pathway / Fleet management. */
export const FleetRouteStops = createPattern(FleetRouteStopsView)
