import { createPattern } from './patterns/Pattern'
import { VenueMetricView } from './patterns/views/VenueMetric'

export type { VenueMetricProps } from './patterns/views/VenueMetric'

/** Period indicator / Tickets and events. */
export const VenueMetric = createPattern(VenueMetricView)
