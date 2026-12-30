import { createPattern } from './patterns/Pattern'
import { DevStageMapView } from './patterns/views/DevStageMap'

export type { DevStageMapProps } from './patterns/views/DevStageMap'

/** Transition matrix / Development of software. */
export const DevStageMap = createPattern(DevStageMapView)
