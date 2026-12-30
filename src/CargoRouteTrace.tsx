import { createPattern } from './patterns/Pattern'
import { CargoRouteTraceView } from './patterns/views/CargoRouteTrace'

export type { CargoRouteTraceProps } from './patterns/views/CargoRouteTrace'

/** Map / Transportation. */
export const CargoRouteTrace = createPattern(CargoRouteTraceView)
