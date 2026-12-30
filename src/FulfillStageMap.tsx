import { createPattern } from './patterns/Pattern'
import { FulfillStageMapView } from './patterns/views/FulfillStageMap'

export type { FulfillStageMapProps } from './patterns/views/FulfillStageMap'

/** Transition matrix / Warehouse and equipment. */
export const FulfillStageMap = createPattern(FulfillStageMapView)
