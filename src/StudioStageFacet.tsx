import { createPattern } from './patterns/Pattern'
import { StudioStageFacetView } from './patterns/views/StudioStageFacet'

export type { StudioStageFacetProps } from './patterns/views/StudioStageFacet'

/** Stage filter / Photo studios. */
export const StudioStageFacet = createPattern(StudioStageFacetView)
