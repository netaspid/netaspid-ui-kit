import { createPattern } from './patterns/Pattern'
import { AccountSelectionTotalView } from './patterns/views/AccountSelectionTotal'

export type { AccountSelectionTotalProps } from './patterns/views/AccountSelectionTotal'

/** Selection total / Banking. */
export const AccountSelectionTotal = createPattern(AccountSelectionTotalView)
