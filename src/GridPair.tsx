import { createPattern } from './patterns/Pattern'
import { GridPairView } from './patterns/views/GridPair'

export type { GridPairProps } from './patterns/views/GridPair'

/** Record comparison / The power grid. */
export const GridPair = createPattern(GridPairView)
