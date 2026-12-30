import { createPattern } from './patterns/Pattern'
import { OnboardStageFacetView } from './patterns/views/OnboardStageFacet'

export type { OnboardStageFacetProps } from './patterns/views/OnboardStageFacet'

/** Stage filter / Staff adaptation. */
export const OnboardStageFacet = createPattern(OnboardStageFacetView)
