import { createPattern } from './patterns/Pattern'
import { AccountCapacitySegmentsView } from './patterns/views/AccountCapacitySegments'

export type { AccountCapacitySegmentsProps } from './patterns/views/AccountCapacitySegments'

/** Capacity breakdown / Banking. */
export const AccountCapacitySegments = createPattern(AccountCapacitySegmentsView)
