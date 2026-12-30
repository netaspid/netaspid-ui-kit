import { createPattern } from './patterns/Pattern'
import { FieldRelationView } from './patterns/views/FieldRelation'

export type { FieldRelationProps } from './patterns/views/FieldRelation'

/** Related item / On-site service. */
export const FieldRelation = createPattern(FieldRelationView)
