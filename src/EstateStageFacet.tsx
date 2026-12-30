import { createPattern } from './patterns/Pattern'
import { EstateStageFacetView } from './patterns/views/EstateStageFacet'

export type { EstateStageFacetProps } from './patterns/views/EstateStageFacet'

/** Stage filter / Real estate. */
export const EstateStageFacet = createPattern(EstateStageFacetView)
