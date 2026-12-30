import { createPattern } from './patterns/Pattern'
import { RecruitMetricView } from './patterns/views/RecruitMetric'

export type { RecruitMetricProps } from './patterns/views/RecruitMetric'

/** Period indicator / Staff selection. */
export const RecruitMetric = createPattern(RecruitMetricView)
