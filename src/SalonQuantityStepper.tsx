import { createPattern } from './patterns/Pattern'
import { SalonQuantityStepperView } from './patterns/views/SalonQuantityStepper'

export type { SalonQuantityStepperProps } from './patterns/views/SalonQuantityStepper'

/** Places / Salons and services. */
export const SalonQuantityStepper = createPattern(SalonQuantityStepperView)
