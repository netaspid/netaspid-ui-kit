import { createPattern } from './patterns/Pattern'
import { AccountOwnerView } from './patterns/views/AccountOwner'

export type { AccountOwnerProps } from './patterns/views/AccountOwner'

/** Assignee selection / Banking. */
export const AccountOwner = createPattern(AccountOwnerView)
