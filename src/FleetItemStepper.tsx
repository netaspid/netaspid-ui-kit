import { createPattern } from './patterns/Pattern'
import { FleetItemStepperView } from './patterns/views/FleetItemStepper'

export type { FleetItemStepperProps } from './patterns/views/FleetItemStepper'

/** Number of seats / Fleet management. */
export const FleetItemStepper = createPattern(FleetItemStepperView)
