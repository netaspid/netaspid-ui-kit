import { createPattern } from './patterns/Pattern'
import { RentalStageFacetView } from './patterns/views/RentalStageFacet'

export type { RentalStageFacetProps } from './patterns/views/RentalStageFacet'

/** Stage filter / Rental of equipment. */
export const RentalStageFacet = createPattern(RentalStageFacetView)
