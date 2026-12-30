import { createPattern } from './patterns/Pattern'
import { MeetBatchView } from './patterns/views/MeetBatch'

export type { MeetBatchProps } from './patterns/views/MeetBatch'

/** Batch operation / Negotiating. */
export const MeetBatch = createPattern(MeetBatchView)
