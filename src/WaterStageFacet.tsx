import { createPattern } from './patterns/Pattern'
import { WaterStageFacetView } from './patterns/views/WaterStageFacet'

export type { WaterStageFacetProps } from './patterns/views/WaterStageFacet'

/** Stage filter / Water supply. */
export const WaterStageFacet = createPattern(WaterStageFacetView)
