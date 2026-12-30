import { createPattern } from './patterns/Pattern'
import { SupportFormStepperView } from './patterns/views/SupportFormStepper'

export type { SupportFormStepperProps } from './patterns/views/SupportFormStepper'

/** Stages / Support. */
export const SupportFormStepper = createPattern(SupportFormStepperView)
