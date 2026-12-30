import { createPattern } from './patterns/Pattern'
import { ClinicJournalView } from './patterns/views/ClinicJournal'

export type { ClinicJournalProps } from './patterns/views/ClinicJournal'

/** Route history / Enrollment in the clinic. */
export const ClinicJournal = createPattern(ClinicJournalView)
