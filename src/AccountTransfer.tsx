import { createPattern } from './patterns/Pattern'
import { AccountTransferView } from './patterns/views/AccountTransfer'

export type { AccountTransferProps } from './patterns/views/AccountTransfer'

/** Ownership transfer / Banking. */
export const AccountTransfer = createPattern(AccountTransferView)
