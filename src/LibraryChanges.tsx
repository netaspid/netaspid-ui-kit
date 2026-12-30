import { createPattern } from './patterns/Pattern'
import { LibraryChangesView } from './patterns/views/LibraryChanges'

export type { LibraryChangesProps } from './patterns/views/LibraryChanges'

/** Change preview / Library. */
export const LibraryChanges = createPattern(LibraryChangesView)
