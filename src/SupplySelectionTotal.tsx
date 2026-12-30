import { createPattern } from './patterns/Pattern'
import { SupplySelectionTotalView } from './patterns/views/SupplySelectionTotal'

export type { SupplySelectionTotalProps } from './patterns/views/SupplySelectionTotal'

/** Selection total / Procurement. */
export const SupplySelectionTotal = createPattern(SupplySelectionTotalView)
