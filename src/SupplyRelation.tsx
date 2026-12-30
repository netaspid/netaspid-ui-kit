import { createPattern } from './patterns/Pattern'
import { SupplyRelationView } from './patterns/views/SupplyRelation'

export type { SupplyRelationProps } from './patterns/views/SupplyRelation'

/** Related item / Procurement. */
export const SupplyRelation = createPattern(SupplyRelationView)
