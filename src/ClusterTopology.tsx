import { createPattern } from './patterns/Pattern'
import { ClusterTopologyView } from './patterns/views/ClusterTopology'

export type { ClusterTopologyProps } from './patterns/views/ClusterTopology'

/** Cluster of nodes. */
export const ClusterTopology = createPattern(ClusterTopologyView)
