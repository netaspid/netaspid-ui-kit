import { createPattern } from './patterns/Pattern'
import { AgroRelationView } from './patterns/views/AgroRelation'

export type { AgroRelationProps } from './patterns/views/AgroRelation'

/** Related item / Greenhouses. */
export const AgroRelation = createPattern(AgroRelationView)
