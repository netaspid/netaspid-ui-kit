import { createPattern } from './patterns/Pattern'
import { SalonStageMapView } from './patterns/views/SalonStageMap'

export type { SalonStageMapProps } from './patterns/views/SalonStageMap'

/** Transition matrix / Salons and services. */
export const SalonStageMap = createPattern(SalonStageMapView)
