import { createPattern } from './patterns/Pattern'
import { UndoRedoView } from './patterns/views/UndoRedo'

export type { UndoRedoProps } from './patterns/views/UndoRedo'

/** History of change. */
export const UndoRedo = createPattern(UndoRedoView)
