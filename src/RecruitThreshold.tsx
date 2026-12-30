import { createPattern } from './patterns/Pattern'
import { RecruitThresholdView } from './patterns/views/RecruitThreshold'

export type { RecruitThresholdProps } from './patterns/views/RecruitThreshold'

/** Threshold check / Staff selection. */
export const RecruitThreshold = createPattern(RecruitThresholdView)
