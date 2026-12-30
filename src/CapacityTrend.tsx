import { createPattern } from './patterns/Pattern'
import { CapacityTrendView } from './patterns/views/CapacityTrend'

export type { CapacityTrendProps } from './patterns/views/CapacityTrend'

/** Resource projection. */
export const CapacityTrend = createPattern(CapacityTrendView)
