import { createPattern } from './patterns/Pattern'
import { AccountLookupView } from './patterns/views/AccountLookup'

export type { AccountLookupProps } from './patterns/views/AccountLookup'

/** Item lookup / Banking. */
export const AccountLookup = createPattern(AccountLookupView)
