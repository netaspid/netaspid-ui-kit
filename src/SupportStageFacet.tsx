import { createPattern } from './patterns/Pattern'
import { SupportStageFacetView } from './patterns/views/SupportStageFacet'

export type { SupportStageFacetProps } from './patterns/views/SupportStageFacet'

/** Stage filter / Support. */
export const SupportStageFacet = createPattern(SupportStageFacetView)
