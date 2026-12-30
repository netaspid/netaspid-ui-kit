import { createPattern } from './patterns/Pattern'
import { MunicipalStageFacetView } from './patterns/views/MunicipalStageFacet'

export type { MunicipalStageFacetProps } from './patterns/views/MunicipalStageFacet'

/** Stage filter / Urban services. */
export const MunicipalStageFacet = createPattern(MunicipalStageFacetView)
