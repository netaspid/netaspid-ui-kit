import { createPattern } from './patterns/Pattern'
import { LicenseBatchView } from './patterns/views/LicenseBatch'

export type { LicenseBatchProps } from './patterns/views/LicenseBatch'

/** Batch operation / Subscriptions and licences. */
export const LicenseBatch = createPattern(LicenseBatchView)
