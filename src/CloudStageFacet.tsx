import { createPattern } from './patterns/Pattern'
import { CloudStageFacetView } from './patterns/views/CloudStageFacet'

export type { CloudStageFacetProps } from './patterns/views/CloudStageFacet'

/** Stage filter / Cloud resources. */
export const CloudStageFacet = createPattern(CloudStageFacetView)
