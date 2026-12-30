import { createPattern } from './patterns/Pattern'
import { SalonStageFacetView } from './patterns/views/SalonStageFacet'

export type { SalonStageFacetProps } from './patterns/views/SalonStageFacet'

/** Stage filter / Salons and services. */
export const SalonStageFacet = createPattern(SalonStageFacetView)
