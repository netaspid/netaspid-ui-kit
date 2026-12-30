import { createPattern } from './patterns/Pattern'
import { CargoStageMapView } from './patterns/views/CargoStageMap'

export type { CargoStageMapProps } from './patterns/views/CargoStageMap'

/** Transition matrix / Transportation. */
export const CargoStageMap = createPattern(CargoStageMapView)
