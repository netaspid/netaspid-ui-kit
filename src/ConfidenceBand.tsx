import { createPattern } from './patterns/Pattern'
import { ConfidenceBandView } from './patterns/views/ConfidenceBand'

export type { ConfidenceBandProps } from './patterns/views/ConfidenceBand'

/** Trust area. */
export const ConfidenceBand = createPattern(ConfidenceBandView)
