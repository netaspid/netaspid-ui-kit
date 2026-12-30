import { createPattern } from './patterns/Pattern'
import { DatasetStageMapView } from './patterns/views/DatasetStageMap'

export type { DatasetStageMapProps } from './patterns/views/DatasetStageMap'

/** Transition matrix / Data markup. */
export const DatasetStageMap = createPattern(DatasetStageMapView)
