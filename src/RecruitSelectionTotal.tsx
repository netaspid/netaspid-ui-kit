import { createPattern } from './patterns/Pattern'
import { RecruitSelectionTotalView } from './patterns/views/RecruitSelectionTotal'

export type { RecruitSelectionTotalProps } from './patterns/views/RecruitSelectionTotal'

/** Selection total / Staff selection. */
export const RecruitSelectionTotal = createPattern(RecruitSelectionTotalView)
