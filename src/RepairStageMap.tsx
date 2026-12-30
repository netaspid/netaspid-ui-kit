import { createPattern } from './patterns/Pattern'
import { RepairStageMapView } from './patterns/views/RepairStageMap'

export type { RepairStageMapProps } from './patterns/views/RepairStageMap'

/** Transition matrix / Repair of machinery. */
export const RepairStageMap = createPattern(RepairStageMapView)
