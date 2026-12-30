import { createPattern } from './patterns/Pattern'
import { TowerRelationView } from './patterns/views/TowerRelation'

export type { TowerRelationProps } from './patterns/views/TowerRelation'

/** Related item / Telecom. */
export const TowerRelation = createPattern(TowerRelationView)
