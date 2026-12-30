import { createPattern } from './patterns/Pattern'
import { FormStepperView } from './patterns/views/FormStepper'

export type { FormStepperProps } from './patterns/views/FormStepper'

/** Steps of form. */
export const FormStepper = createPattern(FormStepperView)
