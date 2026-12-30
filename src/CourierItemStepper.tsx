import { createPattern } from './patterns/Pattern'
import { CourierItemStepperView } from './patterns/views/CourierItemStepper'

export type { CourierItemStepperProps } from './patterns/views/CourierItemStepper'

/** Number of seats / Courier delivery. */
export const CourierItemStepper = createPattern(CourierItemStepperView)
