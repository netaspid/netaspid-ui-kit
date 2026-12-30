import { createPattern } from './patterns/Pattern'
import { GrantRelationView } from './patterns/views/GrantRelation'

export type { GrantRelationProps } from './patterns/views/GrantRelation'

/** Related item / Grants. */
export const GrantRelation = createPattern(GrantRelationView)
