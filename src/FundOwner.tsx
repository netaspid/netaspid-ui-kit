import { createPattern } from './patterns/Pattern'
import { FundOwnerView } from './patterns/views/FundOwner'

export type { FundOwnerProps } from './patterns/views/FundOwner'

/** Assignee selection / Charity. */
export const FundOwner = createPattern(FundOwnerView)
