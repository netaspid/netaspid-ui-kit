import { createPattern } from './patterns/Pattern'
import { FulfillRouteStopsView } from './patterns/views/FulfillRouteStops'

export type { FulfillRouteStopsProps } from './patterns/views/FulfillRouteStops'

/** Pathway / Warehouse and equipment. */
export const FulfillRouteStops = createPattern(FulfillRouteStopsView)
