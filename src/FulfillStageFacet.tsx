import { createPattern } from './patterns/Pattern'
import { FulfillStageFacetView } from './patterns/views/FulfillStageFacet'

export type { FulfillStageFacetProps } from './patterns/views/FulfillStageFacet'

/** Stage filter / Warehouse and equipment. */
export const FulfillStageFacet = createPattern(FulfillStageFacetView)
