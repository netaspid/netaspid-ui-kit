import { createPattern } from './patterns/Pattern'
import { StudioQuantityStepperView } from './patterns/views/StudioQuantityStepper'

export type { StudioQuantityStepperProps } from './patterns/views/StudioQuantityStepper'

/** Places / Photo studios. */
export const StudioQuantityStepper = createPattern(StudioQuantityStepperView)
