import { createPattern } from './patterns/Pattern'
import { RecruitBatchView } from './patterns/views/RecruitBatch'

export type { RecruitBatchProps } from './patterns/views/RecruitBatch'

/** Batch operation / Staff selection. */
export const RecruitBatch = createPattern(RecruitBatchView)
