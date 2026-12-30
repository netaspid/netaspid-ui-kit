import { createPattern } from './patterns/Pattern'
import { MediaRelationView } from './patterns/views/MediaRelation'

export type { MediaRelationProps } from './patterns/views/MediaRelation'

/** Related item / Media planning. */
export const MediaRelation = createPattern(MediaRelationView)
