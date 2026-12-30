import { createPattern } from './patterns/Pattern'
import { BuildTopologyView } from './patterns/views/BuildTopology'

export type { BuildTopologyProps } from './patterns/views/BuildTopology'

/** Links / Assembling systems. */
export const BuildTopology = createPattern(BuildTopologyView)
