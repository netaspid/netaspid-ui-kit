import { createPattern } from './patterns/Pattern'
import { SparkBarsView } from './patterns/views/SparkBars'

export type { SparkBarsProps } from './patterns/views/SparkBars'

/** Micro-tumbs. */
export const SparkBars = createPattern(SparkBarsView)
