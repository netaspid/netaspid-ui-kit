import { createPattern } from './patterns/Pattern'
import { DesignStageFacetView } from './patterns/views/DesignStageFacet'

export type { DesignStageFacetProps } from './patterns/views/DesignStageFacet'

/** Stage filter / Designing. */
export const DesignStageFacet = createPattern(DesignStageFacetView)
