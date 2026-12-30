import { createPattern } from './patterns/Pattern'
import { AccountStatusActionView } from './patterns/views/AccountStatusAction'

export type { AccountStatusActionProps } from './patterns/views/AccountStatusAction'

/** Status action / Banking. */
export const AccountStatusAction = createPattern(AccountStatusActionView)
