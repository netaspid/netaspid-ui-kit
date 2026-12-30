import { createPattern } from './patterns/Pattern'
import { LibraryShareView } from './patterns/views/LibraryShare'

export type { LibraryShareProps } from './patterns/views/LibraryShare'

/** Metric breakdown / Library. */
export const LibraryShare = createPattern(LibraryShareView)
