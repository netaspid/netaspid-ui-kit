import { createPattern } from './patterns/Pattern'
import { FulfillSelectionTotalView } from './patterns/views/FulfillSelectionTotal'

export type { FulfillSelectionTotalProps } from './patterns/views/FulfillSelectionTotal'

/** Selection total / Warehouse and equipment. */
export const FulfillSelectionTotal = createPattern(FulfillSelectionTotalView)
