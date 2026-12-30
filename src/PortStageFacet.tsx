import { createPattern } from './patterns/Pattern'
import { PortStageFacetView } from './patterns/views/PortStageFacet'

export type { PortStageFacetProps } from './patterns/views/PortStageFacet'

/** Stage filter / Maritime logistics. */
export const PortStageFacet = createPattern(PortStageFacetView)
