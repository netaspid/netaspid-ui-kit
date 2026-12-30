import { createPattern } from './patterns/Pattern'
import { PrintStageMapView } from './patterns/views/PrintStageMap'

export type { PrintStageMapProps } from './patterns/views/PrintStageMap'

/** Transition matrix / Printing. */
export const PrintStageMap = createPattern(PrintStageMapView)
