import { createPattern } from './patterns/Pattern'
import { LocaleBatchView } from './patterns/views/LocaleBatch'

export type { LocaleBatchProps } from './patterns/views/LocaleBatch'

/** Batch operation / Translations. */
export const LocaleBatch = createPattern(LocaleBatchView)
