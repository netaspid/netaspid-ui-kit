import { createPattern } from './patterns/Pattern'
import { FieldChecklistView } from './patterns/views/FieldChecklist'

export type { FieldChecklistProps } from './patterns/views/FieldChecklist'

/** Completeness check / On-site service. */
export const FieldChecklist = createPattern(FieldChecklistView)
