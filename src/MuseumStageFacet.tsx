import { createPattern } from './patterns/Pattern'
import { MuseumStageFacetView } from './patterns/views/MuseumStageFacet'

export type { MuseumStageFacetProps } from './patterns/views/MuseumStageFacet'

/** Stage filter / Museum funds. */
export const MuseumStageFacet = createPattern(MuseumStageFacetView)
