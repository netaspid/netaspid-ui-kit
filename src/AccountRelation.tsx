import { createPattern } from './patterns/Pattern'
import { AccountRelationView } from './patterns/views/AccountRelation'

export type { AccountRelationProps } from './patterns/views/AccountRelation'

/** Related item / Banking. */
export const AccountRelation = createPattern(AccountRelationView)
