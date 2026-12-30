import { createPattern } from './patterns/Pattern'
import { BudgetQuantityStepperView } from './patterns/views/BudgetQuantityStepper'

export type { BudgetQuantityStepperProps } from './patterns/views/BudgetQuantityStepper'

/** Package size / Budget planning. */
export const BudgetQuantityStepper = createPattern(BudgetQuantityStepperView)
