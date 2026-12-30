import { createPattern } from './patterns/Pattern'
import { MealTransferView } from './patterns/views/MealTransfer'

export type { MealTransferProps } from './patterns/views/MealTransfer'

/** Ownership transfer / Delivery of food. */
export const MealTransfer = createPattern(MealTransferView)
