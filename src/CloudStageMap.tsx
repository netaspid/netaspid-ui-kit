import { createPattern } from './patterns/Pattern'
import { CloudStageMapView } from './patterns/views/CloudStageMap'

export type { CloudStageMapProps } from './patterns/views/CloudStageMap'

/** Transition matrix / Cloud resources. */
export const CloudStageMap = createPattern(CloudStageMapView)
