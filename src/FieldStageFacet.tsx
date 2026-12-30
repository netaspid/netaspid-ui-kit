import { createPattern } from './patterns/Pattern'
import { FieldStageFacetView } from './patterns/views/FieldStageFacet'

export type { FieldStageFacetProps } from './patterns/views/FieldStageFacet'

/** Stage filter / On-site service. */
export const FieldStageFacet = createPattern(FieldStageFacetView)
