import { createPattern } from './patterns/Pattern'
import { MoveRelationView } from './patterns/views/MoveRelation'

export type { MoveRelationProps } from './patterns/views/MoveRelation'

/** Related item / Relocations. */
export const MoveRelation = createPattern(MoveRelationView)
