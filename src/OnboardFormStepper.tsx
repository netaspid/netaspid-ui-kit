import { createPattern } from './patterns/Pattern'
import { OnboardFormStepperView } from './patterns/views/OnboardFormStepper'

export type { OnboardFormStepperProps } from './patterns/views/OnboardFormStepper'

/** Stages / Staff adaptation. */
export const OnboardFormStepper = createPattern(OnboardFormStepperView)
