import { createPattern } from './patterns/Pattern'
import { RailRouteStopsView } from './patterns/views/RailRouteStops'

export type { RailRouteStopsProps } from './patterns/views/RailRouteStops'

/** Pathway / The railway. */
export const RailRouteStops = createPattern(RailRouteStopsView)
