import { createPattern } from './patterns/Pattern'
import { MuseumMetricView } from './patterns/views/MuseumMetric'

export type { MuseumMetricProps } from './patterns/views/MuseumMetric'

/** Period indicator / Museum funds. */
export const MuseumMetric = createPattern(MuseumMetricView)
