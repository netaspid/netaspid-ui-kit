import { createPattern } from './patterns/Pattern'
import { GridStageFacetView } from './patterns/views/GridStageFacet'

export type { GridStageFacetProps } from './patterns/views/GridStageFacet'

/** Stage filter / The power grid. */
export const GridStageFacet = createPattern(GridStageFacetView)
