import { createPattern } from './patterns/Pattern'
import { RailItemStepperView } from './patterns/views/RailItemStepper'

export type { RailItemStepperProps } from './patterns/views/RailItemStepper'

/** Number of seats / The railway. */
export const RailItemStepper = createPattern(RailItemStepperView)
