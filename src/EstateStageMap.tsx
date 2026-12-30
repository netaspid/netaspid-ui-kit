import { createPattern } from './patterns/Pattern'
import { EstateStageMapView } from './patterns/views/EstateStageMap'

export type { EstateStageMapProps } from './patterns/views/EstateStageMap'

/** Transition matrix / Real estate. */
export const EstateStageMap = createPattern(EstateStageMapView)
