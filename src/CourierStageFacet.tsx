import { createPattern } from './patterns/Pattern'
import { CourierStageFacetView } from './patterns/views/CourierStageFacet'

export type { CourierStageFacetProps } from './patterns/views/CourierStageFacet'

/** Stage filter / Courier delivery. */
export const CourierStageFacet = createPattern(CourierStageFacetView)
