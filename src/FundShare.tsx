import { createPattern } from './patterns/Pattern'
import { FundShareView } from './patterns/views/FundShare'

export type { FundShareProps } from './patterns/views/FundShare'

/** Metric breakdown / Charity. */
export const FundShare = createPattern(FundShareView)
