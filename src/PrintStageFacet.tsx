import { createPattern } from './patterns/Pattern'
import { PrintStageFacetView } from './patterns/views/PrintStageFacet'

export type { PrintStageFacetProps } from './patterns/views/PrintStageFacet'

/** Stage filter / Printing. */
export const PrintStageFacet = createPattern(PrintStageFacetView)
