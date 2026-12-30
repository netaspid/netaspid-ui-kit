import { createPattern } from './patterns/Pattern'
import { ExpenseBatchView } from './patterns/views/ExpenseBatch'

export type { ExpenseBatchProps } from './patterns/views/ExpenseBatch'

/** Batch operation / Advance reports. */
export const ExpenseBatch = createPattern(ExpenseBatchView)
