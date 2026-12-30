import { createPattern } from './patterns/Pattern'
import { WaterTopologyView } from './patterns/views/WaterTopology'

export type { WaterTopologyProps } from './patterns/views/WaterTopology'

/** Links / Water supply. */
export const WaterTopology = createPattern(WaterTopologyView)
