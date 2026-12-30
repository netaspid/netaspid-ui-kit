import { createPattern } from './patterns/Pattern'
import { AirRelationView } from './patterns/views/AirRelation'

export type { AirRelationProps } from './patterns/views/AirRelation'

/** Related item / Air quality. */
export const AirRelation = createPattern(AirRelationView)
