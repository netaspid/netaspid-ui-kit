import { createPattern } from './patterns/Pattern'
import { GridAnomalyMapView } from './patterns/views/GridAnomalyMap'

export type { GridAnomalyMapProps } from './patterns/views/GridAnomalyMap'

/** Map of events / The power grid. */
export const GridAnomalyMap = createPattern(GridAnomalyMapView)
