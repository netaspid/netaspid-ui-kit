import { createPattern } from './patterns/Pattern'
import { StreamSignalView } from './patterns/views/StreamSignal'

export type { StreamSignalProps } from './patterns/views/StreamSignal'

/** Analytics dashboard / Streaming. */
export const StreamSignal = createPattern(StreamSignalView)
