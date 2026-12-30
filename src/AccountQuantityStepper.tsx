import { createPattern } from './patterns/Pattern'
import { AccountQuantityStepperView } from './patterns/views/AccountQuantityStepper'

export type { AccountQuantityStepperProps } from './patterns/views/AccountQuantityStepper'

/** Package size / Banking. */
export const AccountQuantityStepper = createPattern(AccountQuantityStepperView)
