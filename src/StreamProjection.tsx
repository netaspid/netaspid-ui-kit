import { createPattern } from './patterns/Pattern'
import { StreamProjectionView } from './patterns/views/StreamProjection'

export type { StreamProjectionProps } from './patterns/views/StreamProjection'

/** Period forecast / Streaming. */
export const StreamProjection = createPattern(StreamProjectionView)
