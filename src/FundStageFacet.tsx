import { createPattern } from './patterns/Pattern'
import { FundStageFacetView } from './patterns/views/FundStageFacet'

export type { FundStageFacetProps } from './patterns/views/FundStageFacet'

/** Stage filter / Charity. */
export const FundStageFacet = createPattern(FundStageFacetView)
