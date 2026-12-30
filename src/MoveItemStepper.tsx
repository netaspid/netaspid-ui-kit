import { createPattern } from './patterns/Pattern'
import { MoveItemStepperView } from './patterns/views/MoveItemStepper'

export type { MoveItemStepperProps } from './patterns/views/MoveItemStepper'

/** Number of seats / Relocations. */
export const MoveItemStepper = createPattern(MoveItemStepperView)
