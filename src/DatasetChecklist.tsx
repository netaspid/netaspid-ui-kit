import { createPattern } from './patterns/Pattern'
import { DatasetChecklistView } from './patterns/views/DatasetChecklist'

export type { DatasetChecklistProps } from './patterns/views/DatasetChecklist'

/** Completeness check / Data markup. */
export const DatasetChecklist = createPattern(DatasetChecklistView)
