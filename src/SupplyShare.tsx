import { createPattern } from './patterns/Pattern'
import { SupplyShareView } from './patterns/views/SupplyShare'

export type { SupplyShareProps } from './patterns/views/SupplyShare'

/** Metric breakdown / Procurement. */
export const SupplyShare = createPattern(SupplyShareView)
