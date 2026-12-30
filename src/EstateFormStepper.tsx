import { createPattern } from './patterns/Pattern'
import { EstateFormStepperView } from './patterns/views/EstateFormStepper'

export type { EstateFormStepperProps } from './patterns/views/EstateFormStepper'

/** Stages / Real estate. */
export const EstateFormStepper = createPattern(EstateFormStepperView)
