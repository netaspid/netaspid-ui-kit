import { createPattern } from './patterns/Pattern'
import { RentalQuantityStepperView } from './patterns/views/RentalQuantityStepper'

export type { RentalQuantityStepperProps } from './patterns/views/RentalQuantityStepper'

/** Package size / Rental of equipment. */
export const RentalQuantityStepper = createPattern(RentalQuantityStepperView)
