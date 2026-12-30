import { createPattern } from './patterns/Pattern'
import { AirTopologyView } from './patterns/views/AirTopology'

export type { AirTopologyProps } from './patterns/views/AirTopology'

/** Links / Air quality. */
export const AirTopology = createPattern(AirTopologyView)
