import { createPattern } from './patterns/Pattern'
import { StudioRelationView } from './patterns/views/StudioRelation'

export type { StudioRelationProps } from './patterns/views/StudioRelation'

/** Related item / Photo studios. */
export const StudioRelation = createPattern(StudioRelationView)
