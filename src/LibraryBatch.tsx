import { createPattern } from './patterns/Pattern'
import { LibraryBatchView } from './patterns/views/LibraryBatch'

export type { LibraryBatchProps } from './patterns/views/LibraryBatch'

/** Batch operation / Library. */
export const LibraryBatch = createPattern(LibraryBatchView)
