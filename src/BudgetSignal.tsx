import { createPattern } from './patterns/Pattern'
import { BudgetSignalView } from './patterns/views/BudgetSignal'

export type { BudgetSignalProps } from './patterns/views/BudgetSignal'

/** Analytics dashboard / Budget planning. */
export const BudgetSignal = createPattern(BudgetSignalView)
