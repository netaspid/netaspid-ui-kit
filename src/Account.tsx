import { createPattern } from './patterns/Pattern'
import { AccountView } from './patterns/views/Account'

export type { AccountProps } from './patterns/views/Account'

/** Personal account. */
export const Account = createPattern(AccountView)
