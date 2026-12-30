import { createPattern } from './patterns/Pattern'
import { ReturnsRouteStopsView } from './patterns/views/ReturnsRouteStops'

export type { ReturnsRouteStopsProps } from './patterns/views/ReturnsRouteStops'

/** Pathway / Reverse logistics. */
export const ReturnsRouteStops = createPattern(ReturnsRouteStopsView)
