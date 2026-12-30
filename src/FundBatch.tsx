import { createPattern } from './patterns/Pattern'
import { FundBatchView } from './patterns/views/FundBatch'

export type { FundBatchProps } from './patterns/views/FundBatch'

/** Batch operation / Charity. */
export const FundBatch = createPattern(FundBatchView)
