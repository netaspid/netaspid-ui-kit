import { createPattern } from './patterns/Pattern'
import { PolicyStageMapView } from './patterns/views/PolicyStageMap'

export type { PolicyStageMapProps } from './patterns/views/PolicyStageMap'

/** Transition matrix / Insurance. */
export const PolicyStageMap = createPattern(PolicyStageMapView)
