import { createPattern } from './patterns/Pattern'
import { StreamBatchView } from './patterns/views/StreamBatch'

export type { StreamBatchProps } from './patterns/views/StreamBatch'

/** Batch operation / Streaming. */
export const StreamBatch = createPattern(StreamBatchView)
