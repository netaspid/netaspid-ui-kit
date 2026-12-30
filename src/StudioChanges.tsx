import { createPattern } from './patterns/Pattern'
import { StudioChangesView } from './patterns/views/StudioChanges'

export type { StudioChangesProps } from './patterns/views/StudioChanges'

/** Change preview / Photo studios. */
export const StudioChanges = createPattern(StudioChangesView)
