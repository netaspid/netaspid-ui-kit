import { createPattern } from './patterns/Pattern'
import { DevFormStepperView } from './patterns/views/DevFormStepper'

export type { DevFormStepperProps } from './patterns/views/DevFormStepper'

/** Stages / Development of software. */
export const DevFormStepper = createPattern(DevFormStepperView)
