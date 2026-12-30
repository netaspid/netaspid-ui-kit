import { createPattern } from './patterns/Pattern'
import { StreamPairView } from './patterns/views/StreamPair'

export type { StreamPairProps } from './patterns/views/StreamPair'

/** Record comparison / Streaming. */
export const StreamPair = createPattern(StreamPairView)
