import { createPattern } from './patterns/Pattern'
import { ContentBatchView } from './patterns/views/ContentBatch'

export type { ContentBatchProps } from './patterns/views/ContentBatch'

/** Batch operation / Editorial. */
export const ContentBatch = createPattern(ContentBatchView)
