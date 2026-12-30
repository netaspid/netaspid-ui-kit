import { createPattern } from './patterns/Pattern'
import { FundThresholdView } from './patterns/views/FundThreshold'

export type { FundThresholdProps } from './patterns/views/FundThreshold'

/** Threshold check / Charity. */
export const FundThreshold = createPattern(FundThresholdView)
