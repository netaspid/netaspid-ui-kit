import { createPattern } from './patterns/Pattern'
import { PortItemStepperView } from './patterns/views/PortItemStepper'

export type { PortItemStepperProps } from './patterns/views/PortItemStepper'

/** Number of seats / Maritime logistics. */
export const PortItemStepper = createPattern(PortItemStepperView)
