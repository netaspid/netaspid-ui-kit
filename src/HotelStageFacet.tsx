import { createPattern } from './patterns/Pattern'
import { HotelStageFacetView } from './patterns/views/HotelStageFacet'

export type { HotelStageFacetProps } from './patterns/views/HotelStageFacet'

/** Stage filter / Hotels. */
export const HotelStageFacet = createPattern(HotelStageFacetView)
