import { createPattern } from './patterns/Pattern'
import { AccountPairView } from './patterns/views/AccountPair'

export type { AccountPairProps } from './patterns/views/AccountPair'

/** Record comparison / Banking. */
export const AccountPair = createPattern(AccountPairView)
