import { createPattern } from './patterns/Pattern'
import { RecruitChecklistView } from './patterns/views/RecruitChecklist'

export type { RecruitChecklistProps } from './patterns/views/RecruitChecklist'

/** Completeness check / Staff selection. */
export const RecruitChecklist = createPattern(RecruitChecklistView)
