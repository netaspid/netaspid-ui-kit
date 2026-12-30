import { createPattern } from './patterns/Pattern'
import { RecruitReportView } from './patterns/views/RecruitReport'

export type { RecruitReportProps } from './patterns/views/RecruitReport'

/** Export report / Staff selection. */
export const RecruitReport = createPattern(RecruitReportView)
