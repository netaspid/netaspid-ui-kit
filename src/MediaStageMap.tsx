import { createPattern } from './patterns/Pattern'
import { MediaStageMapView } from './patterns/views/MediaStageMap'

export type { MediaStageMapProps } from './patterns/views/MediaStageMap'

/** Transition matrix / Media planning. */
export const MediaStageMap = createPattern(MediaStageMapView)
