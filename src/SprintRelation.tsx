import { createPattern } from './patterns/Pattern'
import { SprintRelationView } from './patterns/views/SprintRelation'

export type { SprintRelationProps } from './patterns/views/SprintRelation'

/** Related item / Team resources. */
export const SprintRelation = createPattern(SprintRelationView)
