import { createPattern } from './patterns/Pattern'
import { DealLossReasonView } from './patterns/views/DealLossReason'

export type { DealLossReasonProps } from './patterns/views/DealLossReason'

/** Reason for refusal. */
export const DealLossReason = createPattern(DealLossReasonView)
