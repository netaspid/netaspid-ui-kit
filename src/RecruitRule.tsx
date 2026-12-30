import { createPattern } from './patterns/Pattern'
import { RecruitRuleView } from './patterns/views/RecruitRule'

export type { RecruitRuleProps } from './patterns/views/RecruitRule'

/** Selection rule / Staff selection. */
export const RecruitRule = createPattern(RecruitRuleView)
