import { createPattern } from './patterns/Pattern'
import { StepperButtonView } from './patterns/views/StepperButton'

export type { StepperButtonProps } from './patterns/views/StepperButton'

/** Pair of step buttons. */
export const StepperButton = createPattern(StepperButtonView)
