import { createPattern } from './patterns/Pattern'
import { DevStageFacetView } from './patterns/views/DevStageFacet'

export type { DevStageFacetProps } from './patterns/views/DevStageFacet'

/** Stage filter / Development of software. */
export const DevStageFacet = createPattern(DevStageFacetView)
