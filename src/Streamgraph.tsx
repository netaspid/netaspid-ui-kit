import { createPattern } from './patterns/Pattern'
import { StreamgraphView } from './patterns/views/Streamgraph'

export type { StreamgraphProps } from './patterns/views/Streamgraph'

/** Time streams. */
export const Streamgraph = createPattern(StreamgraphView)
