import { createPattern } from './patterns/Pattern'
import { AirStageFacetView } from './patterns/views/AirStageFacet'

export type { AirStageFacetProps } from './patterns/views/AirStageFacet'

/** Stage filter / Air quality. */
export const AirStageFacet = createPattern(AirStageFacetView)
