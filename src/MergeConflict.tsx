import { createPattern } from './patterns/Pattern'
import { MergeConflictView } from './patterns/views/MergeConflict'

export type { MergeConflictProps } from './patterns/views/MergeConflict'

/** Conflict resolution. */
export const MergeConflict = createPattern(MergeConflictView)
