import { createPattern } from './patterns/Pattern'
import { GrantChecklistView } from './patterns/views/GrantChecklist'

export type { GrantChecklistProps } from './patterns/views/GrantChecklist'

/** Completeness check / Grants. */
export const GrantChecklist = createPattern(GrantChecklistView)
