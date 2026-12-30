import { createPattern } from './patterns/Pattern'
import { ContentStageMapView } from './patterns/views/ContentStageMap'

export type { ContentStageMapProps } from './patterns/views/ContentStageMap'

/** Transition matrix / Editorial. */
export const ContentStageMap = createPattern(ContentStageMapView)
