import { createPattern } from './patterns/Pattern'
import { MediaBatchView } from './patterns/views/MediaBatch'

export type { MediaBatchProps } from './patterns/views/MediaBatch'

/** Batch operation / Media planning. */
export const MediaBatch = createPattern(MediaBatchView)
