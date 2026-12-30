import { createPattern } from './patterns/Pattern'
import { AuthorStageMapView } from './patterns/views/AuthorStageMap'

export type { AuthorStageMapProps } from './patterns/views/AuthorStageMap'

/** Transition matrix / Publisher. */
export const AuthorStageMap = createPattern(AuthorStageMapView)
