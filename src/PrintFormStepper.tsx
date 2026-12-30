import { createPattern } from './patterns/Pattern'
import { PrintFormStepperView } from './patterns/views/PrintFormStepper'

export type { PrintFormStepperProps } from './patterns/views/PrintFormStepper'

/** Stages / Printing. */
export const PrintFormStepper = createPattern(PrintFormStepperView)
