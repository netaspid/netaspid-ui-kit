import { createPattern } from './patterns/Pattern'
import { ClinicQuantityStepperView } from './patterns/views/ClinicQuantityStepper'

export type { ClinicQuantityStepperProps } from './patterns/views/ClinicQuantityStepper'

/** Places / Enrollment in the clinic. */
export const ClinicQuantityStepper = createPattern(ClinicQuantityStepperView)
