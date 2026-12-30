import { createPattern } from './patterns/Pattern'
import { DatasetRelationView } from './patterns/views/DatasetRelation'

export type { DatasetRelationProps } from './patterns/views/DatasetRelation'

/** Related item / Data markup. */
export const DatasetRelation = createPattern(DatasetRelationView)
