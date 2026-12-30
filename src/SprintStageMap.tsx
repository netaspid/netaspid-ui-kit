import { createPattern } from './patterns/Pattern'
import { SprintStageMapView } from './patterns/views/SprintStageMap'

export type { SprintStageMapProps } from './patterns/views/SprintStageMap'

/** Transition matrix / Team resources. */
export const SprintStageMap = createPattern(SprintStageMapView)
