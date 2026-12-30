import { createPattern } from './patterns/Pattern'
import { OnboardMetricView } from './patterns/views/OnboardMetric'

export type { OnboardMetricProps } from './patterns/views/OnboardMetric'

/** Period indicator / Staff adaptation. */
export const OnboardMetric = createPattern(OnboardMetricView)
