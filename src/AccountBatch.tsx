import { createPattern } from './patterns/Pattern'
import { AccountBatchView } from './patterns/views/AccountBatch'

export type { AccountBatchProps } from './patterns/views/AccountBatch'

/** Batch operation / Banking. */
export const AccountBatch = createPattern(AccountBatchView)
