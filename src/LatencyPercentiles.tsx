import { createPattern } from './patterns/Pattern'
import { LatencyPercentilesView } from './patterns/views/LatencyPercentiles'

export type { LatencyPercentilesProps } from './patterns/views/LatencyPercentiles'

/** Percentyls of delay. */
export const LatencyPercentiles = createPattern(LatencyPercentilesView)
