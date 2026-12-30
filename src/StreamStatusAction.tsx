import { createPattern } from './patterns/Pattern'
import { StreamStatusActionView } from './patterns/views/StreamStatusAction'

export type { StreamStatusActionProps } from './patterns/views/StreamStatusAction'

/** Status action / Streaming. */
export const StreamStatusAction = createPattern(StreamStatusActionView)
