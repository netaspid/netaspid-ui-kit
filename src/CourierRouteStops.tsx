import { createPattern } from './patterns/Pattern'
import { CourierRouteStopsView } from './patterns/views/CourierRouteStops'

export type { CourierRouteStopsProps } from './patterns/views/CourierRouteStops'

/** Pathway / Courier delivery. */
export const CourierRouteStops = createPattern(CourierRouteStopsView)
