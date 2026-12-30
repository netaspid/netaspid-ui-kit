import { createPattern } from './patterns/Pattern'
import { RecruitJournalView } from './patterns/views/RecruitJournal'

export type { RecruitJournalProps } from './patterns/views/RecruitJournal'

/** Route history / Staff selection. */
export const RecruitJournal = createPattern(RecruitJournalView)
