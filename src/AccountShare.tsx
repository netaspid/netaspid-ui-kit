import { createPattern } from './patterns/Pattern'
import { AccountShareView } from './patterns/views/AccountShare'

export type { AccountShareProps } from './patterns/views/AccountShare'

/** Metric breakdown / Banking. */
export const AccountShare = createPattern(AccountShareView)
