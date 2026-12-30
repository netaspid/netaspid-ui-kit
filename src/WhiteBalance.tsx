import { createPattern } from './patterns/Pattern'
import { WhiteBalanceView } from './patterns/views/WhiteBalance'

export type { WhiteBalanceProps } from './patterns/views/WhiteBalance'

/** Warmth of light. */
export const WhiteBalance = createPattern(WhiteBalanceView)
