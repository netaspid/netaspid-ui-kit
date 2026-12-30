import { createPattern } from './patterns/Pattern'
import { QuantityStepperView } from './patterns/views/QuantityStepper'

export type { QuantityStepperProps } from './patterns/views/QuantityStepper'

/** Step-by-step input. */
export const QuantityStepper = createPattern(QuantityStepperView)
