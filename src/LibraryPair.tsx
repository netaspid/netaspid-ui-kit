import { createPattern } from './patterns/Pattern'
import { LibraryPairView } from './patterns/views/LibraryPair'

export type { LibraryPairProps } from './patterns/views/LibraryPair'

/** Record comparison / Library. */
export const LibraryPair = createPattern(LibraryPairView)
