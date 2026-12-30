import { createPattern } from './patterns/Pattern'
import { CourseJournalView } from './patterns/views/CourseJournal'

export type { CourseJournalProps } from './patterns/views/CourseJournal'

/** Route history / Online learning. */
export const CourseJournal = createPattern(CourseJournalView)
