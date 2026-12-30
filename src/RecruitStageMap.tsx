import { createPattern } from './patterns/Pattern'
import { RecruitStageMapView } from './patterns/views/RecruitStageMap'

export type { RecruitStageMapProps } from './patterns/views/RecruitStageMap'

/** Transition matrix / Staff selection. */
export const RecruitStageMap = createPattern(RecruitStageMapView)
