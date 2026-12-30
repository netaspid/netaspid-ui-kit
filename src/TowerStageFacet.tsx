import { createPattern } from './patterns/Pattern'
import { TowerStageFacetView } from './patterns/views/TowerStageFacet'

export type { TowerStageFacetProps } from './patterns/views/TowerStageFacet'

/** Stage filter / Telecom. */
export const TowerStageFacet = createPattern(TowerStageFacetView)
