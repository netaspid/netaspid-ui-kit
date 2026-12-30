import { createPattern } from './patterns/Pattern'
import { StreamEventRibbonView } from './patterns/views/StreamEventRibbon'

export type { StreamEventRibbonProps } from './patterns/views/StreamEventRibbon'

/** History / Streaming. */
export const StreamEventRibbon = createPattern(StreamEventRibbonView)
