import { createPattern } from './patterns/Pattern'
import { CapacitySegmentsView } from './patterns/views/CapacitySegments'

export type { CapacitySegmentsProps } from './patterns/views/CapacitySegments'

/** Container composition. */
export const CapacitySegments = createPattern(CapacitySegmentsView)
