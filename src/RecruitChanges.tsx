import { createPattern } from './patterns/Pattern'
import { RecruitChangesView } from './patterns/views/RecruitChanges'

export type { RecruitChangesProps } from './patterns/views/RecruitChanges'

/** Change preview / Staff selection. */
export const RecruitChanges = createPattern(RecruitChangesView)
