import { createPattern } from './patterns/Pattern'
import { BudgetPercentInputView } from './patterns/views/BudgetPercentInput'

export type { BudgetPercentInputProps } from './patterns/views/BudgetPercentInput'

/** Share / Budget planning. */
export const BudgetPercentInput = createPattern(BudgetPercentInputView)
