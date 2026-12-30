import { createPattern } from './patterns/Pattern'
import { RepairStageFacetView } from './patterns/views/RepairStageFacet'

export type { RepairStageFacetProps } from './patterns/views/RepairStageFacet'

/** Stage filter / Repair of machinery. */
export const RepairStageFacet = createPattern(RepairStageFacetView)
