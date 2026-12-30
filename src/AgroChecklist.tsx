import { createPattern } from './patterns/Pattern'
import { AgroChecklistView } from './patterns/views/AgroChecklist'

export type { AgroChecklistProps } from './patterns/views/AgroChecklist'

/** Completeness check / Greenhouses. */
export const AgroChecklist = createPattern(AgroChecklistView)
