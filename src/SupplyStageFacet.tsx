import { createPattern } from './patterns/Pattern'
import { SupplyStageFacetView } from './patterns/views/SupplyStageFacet'

export type { SupplyStageFacetProps } from './patterns/views/SupplyStageFacet'

/** Stage filter / Procurement. */
export const SupplyStageFacet = createPattern(SupplyStageFacetView)
