import { createPattern } from './patterns/Pattern'
import { PrintThresholdView } from './patterns/views/PrintThreshold'

export type { PrintThresholdProps } from './patterns/views/PrintThreshold'

/** Threshold check / Printing. */
export const PrintThreshold = createPattern(PrintThresholdView)
