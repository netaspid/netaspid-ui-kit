import { createPattern } from './patterns/Pattern'
import { ThermalMapView } from './patterns/views/ThermalMap'

export type { ThermalMapProps } from './patterns/views/ThermalMap'

/** Stand temperature. */
export const ThermalMap = createPattern(ThermalMapView)
