import { createPattern } from './patterns/Pattern'
import { RecruitShareView } from './patterns/views/RecruitShare'

export type { RecruitShareProps } from './patterns/views/RecruitShare'

/** Metric breakdown / Staff selection. */
export const RecruitShare = createPattern(RecruitShareView)
