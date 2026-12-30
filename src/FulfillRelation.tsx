import { createPattern } from './patterns/Pattern'
import { FulfillRelationView } from './patterns/views/FulfillRelation'

export type { FulfillRelationProps } from './patterns/views/FulfillRelation'

/** Related item / Warehouse and equipment. */
export const FulfillRelation = createPattern(FulfillRelationView)
