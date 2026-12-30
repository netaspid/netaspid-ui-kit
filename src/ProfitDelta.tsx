import { createPattern } from './patterns/Pattern'
import { ProfitDeltaView } from './patterns/views/ProfitDelta'

export type { ProfitDeltaProps } from './patterns/views/ProfitDelta'

/** Comparison of profits. */
export const ProfitDelta = createPattern(ProfitDeltaView)
