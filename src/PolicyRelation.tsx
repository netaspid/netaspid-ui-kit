import { createPattern } from './patterns/Pattern'
import { PolicyRelationView } from './patterns/views/PolicyRelation'

export type { PolicyRelationProps } from './patterns/views/PolicyRelation'

/** Related item / Insurance. */
export const PolicyRelation = createPattern(PolicyRelationView)
