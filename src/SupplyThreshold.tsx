import { createPattern } from './patterns/Pattern'
import { SupplyThresholdView } from './patterns/views/SupplyThreshold'

export type { SupplyThresholdProps } from './patterns/views/SupplyThreshold'

/** Threshold check / Procurement. */
export const SupplyThreshold = createPattern(SupplyThresholdView)
