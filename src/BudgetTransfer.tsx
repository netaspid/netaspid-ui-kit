import { createPattern } from './patterns/Pattern'
import { BudgetTransferView } from './patterns/views/BudgetTransfer'

export type { BudgetTransferProps } from './patterns/views/BudgetTransfer'

/** Ownership transfer / Budget planning. */
export const BudgetTransfer = createPattern(BudgetTransferView)
