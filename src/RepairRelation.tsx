import { createPattern } from './patterns/Pattern'
import { RepairRelationView } from './patterns/views/RepairRelation'

export type { RepairRelationProps } from './patterns/views/RepairRelation'

/** Related item / Repair of machinery. */
export const RepairRelation = createPattern(RepairRelationView)
