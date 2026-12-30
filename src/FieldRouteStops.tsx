import { createPattern } from './patterns/Pattern'
import { FieldRouteStopsView } from './patterns/views/FieldRouteStops'

export type { FieldRouteStopsProps } from './patterns/views/FieldRouteStops'

/** Pathway / On-site service. */
export const FieldRouteStops = createPattern(FieldRouteStopsView)
