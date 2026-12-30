import { createPattern } from './patterns/Pattern'
import { PitchStageFacetView } from './patterns/views/PitchStageFacet'

export type { PitchStageFacetProps } from './patterns/views/PitchStageFacet'

/** Stage filter / Advertising agency. */
export const PitchStageFacet = createPattern(PitchStageFacetView)
