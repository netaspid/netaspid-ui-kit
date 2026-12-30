import { createPattern } from './patterns/Pattern'
import { ReturnsStageFacetView } from './patterns/views/ReturnsStageFacet'

export type { ReturnsStageFacetProps } from './patterns/views/ReturnsStageFacet'

/** Stage filter / Reverse logistics. */
export const ReturnsStageFacet = createPattern(ReturnsStageFacetView)
