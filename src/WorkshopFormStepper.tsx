import { createPattern } from './patterns/Pattern'
import { WorkshopFormStepperView } from './patterns/views/WorkshopFormStepper'

export type { WorkshopFormStepperProps } from './patterns/views/WorkshopFormStepper'

/** Stages / Production. */
export const WorkshopFormStepper = createPattern(WorkshopFormStepperView)
