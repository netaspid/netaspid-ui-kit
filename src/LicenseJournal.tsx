import { createPattern } from './patterns/Pattern'
import { LicenseJournalView } from './patterns/views/LicenseJournal'

export type { LicenseJournalProps } from './patterns/views/LicenseJournal'

/** Route history / Subscriptions and licences. */
export const LicenseJournal = createPattern(LicenseJournalView)
