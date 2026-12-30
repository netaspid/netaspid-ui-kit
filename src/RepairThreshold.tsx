import { createPattern } from './patterns/Pattern'
import { RepairThresholdView } from './patterns/views/RepairThreshold'

export type { RepairThresholdProps } from './patterns/views/RepairThreshold'

/** Threshold check / Repair of machinery. */
export const RepairThreshold = createPattern(RepairThresholdView)
