import { createPattern } from './patterns/Pattern'
import { AgroTopologyView } from './patterns/views/AgroTopology'

export type { AgroTopologyProps } from './patterns/views/AgroTopology'

/** Links / Greenhouses. */
export const AgroTopology = createPattern(AgroTopologyView)
