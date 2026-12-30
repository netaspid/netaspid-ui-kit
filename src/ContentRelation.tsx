import { createPattern } from './patterns/Pattern'
import { ContentRelationView } from './patterns/views/ContentRelation'

export type { ContentRelationProps } from './patterns/views/ContentRelation'

/** Related item / Editorial. */
export const ContentRelation = createPattern(ContentRelationView)
