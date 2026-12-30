import { createPattern } from './patterns/Pattern'
import { DesignStageMapView } from './patterns/views/DesignStageMap'

export type { DesignStageMapProps } from './patterns/views/DesignStageMap'

/** Transition matrix / Designing. */
export const DesignStageMap = createPattern(DesignStageMapView)
