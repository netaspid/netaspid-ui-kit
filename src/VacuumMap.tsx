import { createPattern } from './patterns/Pattern'
import { VacuumMapView } from './patterns/views/VacuumMap'

export type { VacuumMapProps } from './patterns/views/VacuumMap'

/** Cleaning area. */
export const VacuumMap = createPattern(VacuumMapView)
