import { createPattern } from './patterns/Pattern'
import { SportQuantityStepperView } from './patterns/views/SportQuantityStepper'

export type { SportQuantityStepperProps } from './patterns/views/SportQuantityStepper'

/** Places / Sports clubs. */
export const SportQuantityStepper = createPattern(SportQuantityStepperView)
