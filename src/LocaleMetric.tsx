import { createPattern } from './patterns/Pattern'
import { LocaleMetricView } from './patterns/views/LocaleMetric'

export type { LocaleMetricProps } from './patterns/views/LocaleMetric'

/** Period indicator / Translations. */
export const LocaleMetric = createPattern(LocaleMetricView)
