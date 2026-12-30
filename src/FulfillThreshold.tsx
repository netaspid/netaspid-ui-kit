import { createPattern } from './patterns/Pattern'
import { FulfillThresholdView } from './patterns/views/FulfillThreshold'

export type { FulfillThresholdProps } from './patterns/views/FulfillThreshold'

/** Threshold check / Warehouse and equipment. */
export const FulfillThreshold = createPattern(FulfillThresholdView)
