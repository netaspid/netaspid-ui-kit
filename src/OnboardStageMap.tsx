import { createPattern } from './patterns/Pattern'
import { OnboardStageMapView } from './patterns/views/OnboardStageMap'

export type { OnboardStageMapProps } from './patterns/views/OnboardStageMap'

/** Transition matrix / Staff adaptation. */
export const OnboardStageMap = createPattern(OnboardStageMapView)
