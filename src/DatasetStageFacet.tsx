import { createPattern } from './patterns/Pattern'
import { DatasetStageFacetView } from './patterns/views/DatasetStageFacet'

export type { DatasetStageFacetProps } from './patterns/views/DatasetStageFacet'

/** Stage filter / Data markup. */
export const DatasetStageFacet = createPattern(DatasetStageFacetView)
