import { createPattern } from './patterns/Pattern'
import { TowerTopologyView } from './patterns/views/TowerTopology'

export type { TowerTopologyProps } from './patterns/views/TowerTopology'

/** Links / Telecom. */
export const TowerTopology = createPattern(TowerTopologyView)
