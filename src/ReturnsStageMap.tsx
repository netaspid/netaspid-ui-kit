import { createPattern } from './patterns/Pattern'
import { ReturnsStageMapView } from './patterns/views/ReturnsStageMap'

export type { ReturnsStageMapProps } from './patterns/views/ReturnsStageMap'

/** Transition matrix / Reverse logistics. */
export const ReturnsStageMap = createPattern(ReturnsStageMapView)
