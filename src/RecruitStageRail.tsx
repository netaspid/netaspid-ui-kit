import { createPattern } from './patterns/Pattern'
import { RecruitStageRailView } from './patterns/views/RecruitStageRail'

export type { RecruitStageRailProps } from './patterns/views/RecruitStageRail'

/** Transition / Staff selection. */
export const RecruitStageRail = createPattern(RecruitStageRailView)
