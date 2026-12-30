import { createPattern } from './patterns/Pattern'
import { AccountChangesView } from './patterns/views/AccountChanges'

export type { AccountChangesProps } from './patterns/views/AccountChanges'

/** Change preview / Banking. */
export const AccountChanges = createPattern(AccountChangesView)
