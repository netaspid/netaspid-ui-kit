import { createPattern } from './patterns/Pattern'
import { StepperView } from './patterns/views/Stepper'

export type { StepperProps } from './patterns/views/Stepper'

/** Stages. */
export const Stepper = createPattern(StepperView)
