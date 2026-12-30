import { createPattern } from './patterns/Pattern'
import { LedgerDiffView } from './patterns/views/LedgerDiff'

export type { LedgerDiffProps } from './patterns/views/LedgerDiff'

/** Verification of wiring. */
export const LedgerDiff = createPattern(LedgerDiffView)
