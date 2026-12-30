import { createPattern } from './patterns/Pattern'
import { ContentFormStepperView } from './patterns/views/ContentFormStepper'

export type { ContentFormStepperProps } from './patterns/views/ContentFormStepper'

/** Stages / Editorial. */
export const ContentFormStepper = createPattern(ContentFormStepperView)
