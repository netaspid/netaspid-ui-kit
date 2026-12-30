import { createPattern } from './patterns/Pattern'
import { SupplyCapacitySegmentsView } from './patterns/views/SupplyCapacitySegments'

export type { SupplyCapacitySegmentsProps } from './patterns/views/SupplyCapacitySegments'

/** Structure / Procurement. */
export const SupplyCapacitySegments = createPattern(SupplyCapacitySegmentsView)
