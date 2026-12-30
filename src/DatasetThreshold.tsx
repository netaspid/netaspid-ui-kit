import { createPattern } from './patterns/Pattern'
import { DatasetThresholdView } from './patterns/views/DatasetThreshold'

export type { DatasetThresholdProps } from './patterns/views/DatasetThreshold'

/** Threshold check / Data markup. */
export const DatasetThreshold = createPattern(DatasetThresholdView)
