import { createPattern } from './patterns/Pattern'
import { WaterRelationView } from './patterns/views/WaterRelation'

export type { WaterRelationProps } from './patterns/views/WaterRelation'

/** Related item / Water supply. */
export const WaterRelation = createPattern(WaterRelationView)
