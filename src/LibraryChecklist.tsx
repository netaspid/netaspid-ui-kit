import { createPattern } from './patterns/Pattern'
import { LibraryChecklistView } from './patterns/views/LibraryChecklist'

export type { LibraryChecklistProps } from './patterns/views/LibraryChecklist'

/** Completeness check / Library. */
export const LibraryChecklist = createPattern(LibraryChecklistView)
