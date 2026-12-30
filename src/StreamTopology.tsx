import { createPattern } from './patterns/Pattern'
import { StreamTopologyView } from './patterns/views/StreamTopology'

export type { StreamTopologyProps } from './patterns/views/StreamTopology'

/** Links / Streaming. */
export const StreamTopology = createPattern(StreamTopologyView)
