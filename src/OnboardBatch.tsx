import { createPattern } from './patterns/Pattern'
import { OnboardBatchView } from './patterns/views/OnboardBatch'

export type { OnboardBatchProps } from './patterns/views/OnboardBatch'

/** Batch operation / Staff adaptation. */
export const OnboardBatch = createPattern(OnboardBatchView)
