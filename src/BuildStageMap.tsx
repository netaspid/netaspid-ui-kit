import { createPattern } from './patterns/Pattern'
import { BuildStageMapView } from './patterns/views/BuildStageMap'

export type { BuildStageMapProps } from './patterns/views/BuildStageMap'

/** Transition matrix / Assembling systems. */
export const BuildStageMap = createPattern(BuildStageMapView)
