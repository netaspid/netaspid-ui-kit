import { createPattern } from './patterns/Pattern'
import { AuthorBatchView } from './patterns/views/AuthorBatch'

export type { AuthorBatchProps } from './patterns/views/AuthorBatch'

/** Batch operation / Publisher. */
export const AuthorBatch = createPattern(AuthorBatchView)
