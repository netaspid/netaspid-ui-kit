import { createPattern } from './patterns/Pattern'
import { LibraryLookupView } from './patterns/views/LibraryLookup'

export type { LibraryLookupProps } from './patterns/views/LibraryLookup'

/** Item lookup / Library. */
export const LibraryLookup = createPattern(LibraryLookupView)
