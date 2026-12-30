import { createPattern } from './patterns/Pattern'
import { RecruitStageFacetView } from './patterns/views/RecruitStageFacet'

export type { RecruitStageFacetProps } from './patterns/views/RecruitStageFacet'

/** Stage filter / Staff selection. */
export const RecruitStageFacet = createPattern(RecruitStageFacetView)
