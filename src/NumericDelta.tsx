import { createPattern } from './patterns/Pattern'
import { NumericDeltaView } from './patterns/views/NumericDelta'

export type { NumericDeltaProps } from './patterns/views/NumericDelta'

/** Differences in values. */
export const NumericDelta = createPattern(NumericDeltaView)
