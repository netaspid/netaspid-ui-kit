import { createPattern } from './patterns/Pattern'
import { CargoStageFacetView } from './patterns/views/CargoStageFacet'

export type { CargoStageFacetProps } from './patterns/views/CargoStageFacet'

/** Stage filter / Transportation. */
export const CargoStageFacet = createPattern(CargoStageFacetView)
