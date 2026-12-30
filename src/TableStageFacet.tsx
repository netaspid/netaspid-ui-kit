import { createPattern } from './patterns/Pattern'
import { TableStageFacetView } from './patterns/views/TableStageFacet'

export type { TableStageFacetProps } from './patterns/views/TableStageFacet'

/** Stage filter / Restaurant. */
export const TableStageFacet = createPattern(TableStageFacetView)
