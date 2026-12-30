import { createPattern } from './patterns/Pattern'
import { GridStageMapView } from './patterns/views/GridStageMap'

export type { GridStageMapProps } from './patterns/views/GridStageMap'

/** Transition matrix / The power grid. */
export const GridStageMap = createPattern(GridStageMapView)
