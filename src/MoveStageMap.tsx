import { createPattern } from './patterns/Pattern'
import { MoveStageMapView } from './patterns/views/MoveStageMap'

export type { MoveStageMapProps } from './patterns/views/MoveStageMap'

/** Transition matrix / Relocations. */
export const MoveStageMap = createPattern(MoveStageMapView)
