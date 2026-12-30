import { createPattern } from './patterns/Pattern'
import { FundPercentInputView } from './patterns/views/FundPercentInput'

export type { FundPercentInputProps } from './patterns/views/FundPercentInput'

/** Share / Charity. */
export const FundPercentInput = createPattern(FundPercentInputView)
