import { createPattern } from './patterns/Pattern'
import { AccountIdentityView } from './patterns/views/AccountIdentity'

export type { AccountIdentityProps } from './patterns/views/AccountIdentity'

/** Item details / Banking. */
export const AccountIdentity = createPattern(AccountIdentityView)
