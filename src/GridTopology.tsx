import { createPattern } from './patterns/Pattern'
import { GridTopologyView } from './patterns/views/GridTopology'

export type { GridTopologyProps } from './patterns/views/GridTopology'

/** Links / The power grid. */
export const GridTopology = createPattern(GridTopologyView)
