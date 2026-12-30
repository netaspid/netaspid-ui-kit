import { createPattern } from './patterns/Pattern'
import { FieldItemStepperView } from './patterns/views/FieldItemStepper'

export type { FieldItemStepperProps } from './patterns/views/FieldItemStepper'

/** Number of seats / On-site service. */
export const FieldItemStepper = createPattern(FieldItemStepperView)
