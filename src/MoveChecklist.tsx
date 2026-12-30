import { createPattern } from './patterns/Pattern'
import { MoveChecklistView } from './patterns/views/MoveChecklist'

export type { MoveChecklistProps } from './patterns/views/MoveChecklist'

/** Completeness check / Relocations. */
export const MoveChecklist = createPattern(MoveChecklistView)
