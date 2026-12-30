import { createPattern } from './patterns/Pattern'
import { GridThresholdView } from './patterns/views/GridThreshold'

export type { GridThresholdProps } from './patterns/views/GridThreshold'

/** Threshold check / The power grid. */
export const GridThreshold = createPattern(GridThresholdView)
