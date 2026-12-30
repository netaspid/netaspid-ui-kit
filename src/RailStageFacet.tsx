import { createPattern } from './patterns/Pattern'
import { RailStageFacetView } from './patterns/views/RailStageFacet'

export type { RailStageFacetProps } from './patterns/views/RailStageFacet'

/** Stage filter / The railway. */
export const RailStageFacet = createPattern(RailStageFacetView)
