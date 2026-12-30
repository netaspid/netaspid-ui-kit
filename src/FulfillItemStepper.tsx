import { createPattern } from './patterns/Pattern'
import { FulfillItemStepperView } from './patterns/views/FulfillItemStepper'

export type { FulfillItemStepperProps } from './patterns/views/FulfillItemStepper'

/** Number of seats / Warehouse and equipment. */
export const FulfillItemStepper = createPattern(FulfillItemStepperView)
