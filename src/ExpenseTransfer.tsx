import { createPattern } from './patterns/Pattern'
import { ExpenseTransferView } from './patterns/views/ExpenseTransfer'

export type { ExpenseTransferProps } from './patterns/views/ExpenseTransfer'

/** Ownership transfer / Advance reports. */
export const ExpenseTransfer = createPattern(ExpenseTransferView)
