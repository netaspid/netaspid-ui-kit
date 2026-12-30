import { createPattern } from './patterns/Pattern'
import { SolarStageFacetView } from './patterns/views/SolarStageFacet'

export type { SolarStageFacetProps } from './patterns/views/SolarStageFacet'

/** Stage filter / Solar power. */
export const SolarStageFacet = createPattern(SolarStageFacetView)
