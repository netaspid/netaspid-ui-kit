import { createPattern } from './patterns/Pattern'
import { TopologyView } from './patterns/views/Topology'

export type { TopologyProps } from './patterns/views/Topology'

/** Topology. */
export const Topology = createPattern(TopologyView)
