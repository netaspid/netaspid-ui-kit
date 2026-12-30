import { createPattern } from './patterns/Pattern'
import { FieldThresholdView } from './patterns/views/FieldThreshold'

export type { FieldThresholdProps } from './patterns/views/FieldThreshold'

/** Threshold check / On-site service. */
export const FieldThreshold = createPattern(FieldThresholdView)
