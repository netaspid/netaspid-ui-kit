import { createPattern } from './patterns/Pattern'
import { FundCapacitySegmentsView } from './patterns/views/FundCapacitySegments'

export type { FundCapacitySegmentsProps } from './patterns/views/FundCapacitySegments'

/** Structure / Charity. */
export const FundCapacitySegments = createPattern(FundCapacitySegmentsView)
