import { createPattern } from './patterns/Pattern'
import { FundQuantityStepperView } from './patterns/views/FundQuantityStepper'

export type { FundQuantityStepperProps } from './patterns/views/FundQuantityStepper'

/** Package size / Charity. */
export const FundQuantityStepper = createPattern(FundQuantityStepperView)
