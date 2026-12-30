import { createPattern } from './patterns/Pattern'
import { StreamLookupView } from './patterns/views/StreamLookup'

export type { StreamLookupProps } from './patterns/views/StreamLookup'

/** Item lookup / Streaming. */
export const StreamLookup = createPattern(StreamLookupView)
