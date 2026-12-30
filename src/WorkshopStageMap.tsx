import { createPattern } from './patterns/Pattern'
import { WorkshopStageMapView } from './patterns/views/WorkshopStageMap'

export type { WorkshopStageMapProps } from './patterns/views/WorkshopStageMap'

/** Transition matrix / Production. */
export const WorkshopStageMap = createPattern(WorkshopStageMapView)
