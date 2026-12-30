import { createPattern } from './patterns/Pattern'
import { SportStageMapView } from './patterns/views/SportStageMap'

export type { SportStageMapProps } from './patterns/views/SportStageMap'

/** Transition matrix / Sports clubs. */
export const SportStageMap = createPattern(SportStageMapView)
