import { createPattern } from './patterns/Pattern'
import { UndoHistoryView } from './patterns/views/UndoHistory'

export type { UndoHistoryProps } from './patterns/views/UndoHistory'

/** History of edits. */
export const UndoHistory = createPattern(UndoHistoryView)
