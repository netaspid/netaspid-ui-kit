import { createPattern } from './patterns/Pattern'
import { StudioStageMapView } from './patterns/views/StudioStageMap'

export type { StudioStageMapProps } from './patterns/views/StudioStageMap'

/** Transition matrix / Photo studios. */
export const StudioStageMap = createPattern(StudioStageMapView)
