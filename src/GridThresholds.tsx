import { createPattern } from './patterns/Pattern'
import { GridThresholdsView } from './patterns/views/GridThresholds'

export type { GridThresholdsProps } from './patterns/views/GridThresholds'

/** Signal threshold / The power grid. */
export const GridThresholds = createPattern(GridThresholdsView)
