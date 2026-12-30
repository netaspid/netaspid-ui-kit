import { createPattern } from './patterns/Pattern'
import { AuthorChecklistView } from './patterns/views/AuthorChecklist'

export type { AuthorChecklistProps } from './patterns/views/AuthorChecklist'

/** Completeness check / Publisher. */
export const AuthorChecklist = createPattern(AuthorChecklistView)
