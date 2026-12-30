import { createPattern } from './patterns/Pattern'
import { StreamStageFacetView } from './patterns/views/StreamStageFacet'

export type { StreamStageFacetProps } from './patterns/views/StreamStageFacet'

/** Stage filter / Streaming. */
export const StreamStageFacet = createPattern(StreamStageFacetView)
