import { createPattern } from './patterns/Pattern'
import { SupportStageMapView } from './patterns/views/SupportStageMap'

export type { SupportStageMapProps } from './patterns/views/SupportStageMap'

/** Transition matrix / Support. */
export const SupportStageMap = createPattern(SupportStageMapView)
