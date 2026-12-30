import { createPattern } from './patterns/Pattern'
import { TableRelationView } from './patterns/views/TableRelation'

export type { TableRelationProps } from './patterns/views/TableRelation'

/** Related item / Restaurant. */
export const TableRelation = createPattern(TableRelationView)
