import { createPattern } from './patterns/Pattern'
import { FundRelationView } from './patterns/views/FundRelation'

export type { FundRelationProps } from './patterns/views/FundRelation'

/** Related item / Charity. */
export const FundRelation = createPattern(FundRelationView)
