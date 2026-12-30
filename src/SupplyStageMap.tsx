import { createPattern } from './patterns/Pattern'
import { SupplyStageMapView } from './patterns/views/SupplyStageMap'

export type { SupplyStageMapProps } from './patterns/views/SupplyStageMap'

/** Transition matrix / Procurement. */
export const SupplyStageMap = createPattern(SupplyStageMapView)
