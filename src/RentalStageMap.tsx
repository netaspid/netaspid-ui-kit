import { createPattern } from './patterns/Pattern'
import { RentalStageMapView } from './patterns/views/RentalStageMap'

export type { RentalStageMapProps } from './patterns/views/RentalStageMap'

/** Transition matrix / Rental of equipment. */
export const RentalStageMap = createPattern(RentalStageMapView)
