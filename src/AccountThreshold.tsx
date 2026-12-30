import { createPattern } from './patterns/Pattern'
import { AccountThresholdView } from './patterns/views/AccountThreshold'

export type { AccountThresholdProps } from './patterns/views/AccountThreshold'

/** Threshold check / Banking. */
export const AccountThreshold = createPattern(AccountThresholdView)
