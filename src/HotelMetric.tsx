import { createPattern } from './patterns/Pattern'
import { HotelMetricView } from './patterns/views/HotelMetric'

export type { HotelMetricProps } from './patterns/views/HotelMetric'

/** Period indicator / Hotels. */
export const HotelMetric = createPattern(HotelMetricView)
