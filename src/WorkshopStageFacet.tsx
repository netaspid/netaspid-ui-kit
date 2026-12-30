import { createPattern } from './patterns/Pattern'
import { WorkshopStageFacetView } from './patterns/views/WorkshopStageFacet'

export type { WorkshopStageFacetProps } from './patterns/views/WorkshopStageFacet'

/** Stage filter / Production. */
export const WorkshopStageFacet = createPattern(WorkshopStageFacetView)
