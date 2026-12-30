import { createPattern } from './patterns/Pattern'
import { FieldStageMapView } from './patterns/views/FieldStageMap'

export type { FieldStageMapProps } from './patterns/views/FieldStageMap'

/** Transition matrix / On-site service. */
export const FieldStageMap = createPattern(FieldStageMapView)
