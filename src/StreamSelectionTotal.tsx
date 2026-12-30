import { createPattern } from './patterns/Pattern'
import { StreamSelectionTotalView } from './patterns/views/StreamSelectionTotal'

export type { StreamSelectionTotalProps } from './patterns/views/StreamSelectionTotal'

/** Selection total / Streaming. */
export const StreamSelectionTotal = createPattern(StreamSelectionTotalView)
