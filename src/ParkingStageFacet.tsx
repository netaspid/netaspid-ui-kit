import { createPattern } from './patterns/Pattern'
import { ParkingStageFacetView } from './patterns/views/ParkingStageFacet'

export type { ParkingStageFacetProps } from './patterns/views/ParkingStageFacet'

/** Stage filter / Parking. */
export const ParkingStageFacet = createPattern(ParkingStageFacetView)
