import { createPattern } from './patterns/Pattern'
import { TableChecklistView } from './patterns/views/TableChecklist'

export type { TableChecklistProps } from './patterns/views/TableChecklist'

/** Completeness check / Restaurant. */
export const TableChecklist = createPattern(TableChecklistView)
