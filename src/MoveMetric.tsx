import { createPattern } from './patterns/Pattern'
import { MoveMetricView } from './patterns/views/MoveMetric'

export type { MoveMetricProps } from './patterns/views/MoveMetric'

/** Period indicator / Relocations. */
export const MoveMetric = createPattern(MoveMetricView)
