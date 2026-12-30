import { createPattern } from './patterns/Pattern'
import { CargoRouteStopsView } from './patterns/views/CargoRouteStops'

export type { CargoRouteStopsProps } from './patterns/views/CargoRouteStops'

/** Pathway / Transportation. */
export const CargoRouteStops = createPattern(CargoRouteStopsView)
