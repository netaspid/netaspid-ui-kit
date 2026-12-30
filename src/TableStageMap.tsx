import { createPattern } from './patterns/Pattern'
import { TableStageMapView } from './patterns/views/TableStageMap'

export type { TableStageMapProps } from './patterns/views/TableStageMap'

/** Transition matrix / Restaurant. */
export const TableStageMap = createPattern(TableStageMapView)
