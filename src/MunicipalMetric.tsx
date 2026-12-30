import { createPattern } from './patterns/Pattern'
import { MunicipalMetricView } from './patterns/views/MunicipalMetric'

export type { MunicipalMetricProps } from './patterns/views/MunicipalMetric'

/** Period indicator / Urban services. */
export const MunicipalMetric = createPattern(MunicipalMetricView)
