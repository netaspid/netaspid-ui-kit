import { createPattern } from './patterns/Pattern'
import { SolarTopologyView } from './patterns/views/SolarTopology'

export type { SolarTopologyProps } from './patterns/views/SolarTopology'

/** Links / Solar power. */
export const SolarTopology = createPattern(SolarTopologyView)
