import { createPattern } from './patterns/Pattern'
import { AccountChecklistView } from './patterns/views/AccountChecklist'

export type { AccountChecklistProps } from './patterns/views/AccountChecklist'

/** Completeness check / Banking. */
export const AccountChecklist = createPattern(AccountChecklistView)
