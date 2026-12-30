import { createPattern } from './patterns/Pattern'
import { MuseumBatchView } from './patterns/views/MuseumBatch'

export type { MuseumBatchProps } from './patterns/views/MuseumBatch'

/** Batch operation / Museum funds. */
export const MuseumBatch = createPattern(MuseumBatchView)
