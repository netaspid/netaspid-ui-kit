import { createPattern } from './patterns/Pattern'
import { ReturnsItemStepperView } from './patterns/views/ReturnsItemStepper'

export type { ReturnsItemStepperProps } from './patterns/views/ReturnsItemStepper'

/** Number of seats / Reverse logistics. */
export const ReturnsItemStepper = createPattern(ReturnsItemStepperView)
