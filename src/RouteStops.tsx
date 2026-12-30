import { createPattern } from './patterns/Pattern'
import { RouteStopsView } from './patterns/views/RouteStops'

export type { RouteStopsProps } from './patterns/views/RouteStops'

/** Stops. */
export const RouteStops = createPattern(RouteStopsView)
