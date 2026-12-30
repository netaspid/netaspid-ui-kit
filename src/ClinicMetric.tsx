import { createPattern } from './patterns/Pattern'
import { ClinicMetricView } from './patterns/views/ClinicMetric'

export type { ClinicMetricProps } from './patterns/views/ClinicMetric'

/** Period indicator / Enrollment in the clinic. */
export const ClinicMetric = createPattern(ClinicMetricView)
