import { createPattern } from './patterns/Pattern'
import { PitchStageMapView } from './patterns/views/PitchStageMap'

export type { PitchStageMapProps } from './patterns/views/PitchStageMap'

/** Transition matrix / Advertising agency. */
export const PitchStageMap = createPattern(PitchStageMapView)
