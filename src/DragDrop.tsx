import { createPattern } from './patterns/Pattern'
import { DragDropView } from './patterns/views/DragDrop'

export type { DragDropProps } from './patterns/views/DragDrop'

/** Sorting by drag and drop. */
export const DragDrop = createPattern(DragDropView)
