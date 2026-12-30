import { createPattern } from './patterns/Pattern'
import { TableThresholdView } from './patterns/views/TableThreshold'

export type { TableThresholdProps } from './patterns/views/TableThreshold'

/** Threshold check / Restaurant. */
export const TableThreshold = createPattern(TableThresholdView)
