import { createPattern } from './patterns/Pattern'
import { GridChecklistView } from './patterns/views/GridChecklist'

export type { GridChecklistProps } from './patterns/views/GridChecklist'

/** Completeness check / The power grid. */
export const GridChecklist = createPattern(GridChecklistView)
