import { createPattern } from './patterns/Pattern'
import { TowerStageMapView } from './patterns/views/TowerStageMap'

export type { TowerStageMapProps } from './patterns/views/TowerStageMap'

/** Transition matrix / Telecom. */
export const TowerStageMap = createPattern(TowerStageMapView)
