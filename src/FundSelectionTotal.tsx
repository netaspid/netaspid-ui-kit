import { createPattern } from './patterns/Pattern'
import { FundSelectionTotalView } from './patterns/views/FundSelectionTotal'

export type { FundSelectionTotalProps } from './patterns/views/FundSelectionTotal'

/** Selection total / Charity. */
export const FundSelectionTotal = createPattern(FundSelectionTotalView)
