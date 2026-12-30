import { createPattern } from './patterns/Pattern'
import { ItemStepperView } from './patterns/views/ItemStepper'

export type { ItemStepperProps } from './patterns/views/ItemStepper'

/** Merchandise counter. */
export const ItemStepper = createPattern(ItemStepperView)
