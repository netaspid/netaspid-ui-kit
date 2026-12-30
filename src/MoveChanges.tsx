import { createPattern } from './patterns/Pattern'
import { MoveChangesView } from './patterns/views/MoveChanges'

export type { MoveChangesProps } from './patterns/views/MoveChanges'

/** Change preview / Relocations. */
export const MoveChanges = createPattern(MoveChangesView)
