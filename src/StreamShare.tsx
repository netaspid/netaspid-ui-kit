import { createPattern } from './patterns/Pattern'
import { StreamShareView } from './patterns/views/StreamShare'

export type { StreamShareProps } from './patterns/views/StreamShare'

/** Metric breakdown / Streaming. */
export const StreamShare = createPattern(StreamShareView)
