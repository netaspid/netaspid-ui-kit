import { createPattern } from './patterns/Pattern'
import { SportStageFacetView } from './patterns/views/SportStageFacet'

export type { SportStageFacetProps } from './patterns/views/SportStageFacet'

/** Stage filter / Sports clubs. */
export const SportStageFacet = createPattern(SportStageFacetView)
