import { createPattern } from './patterns/Pattern'
import { RailRelationView } from './patterns/views/RailRelation'

export type { RailRelationProps } from './patterns/views/RailRelation'

/** Related item / The railway. */
export const RailRelation = createPattern(RailRelationView)
