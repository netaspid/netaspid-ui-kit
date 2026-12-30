import { createPattern } from './patterns/Pattern'
import { MeetMetricView } from './patterns/views/MeetMetric'

export type { MeetMetricProps } from './patterns/views/MeetMetric'

/** Period indicator / Negotiating. */
export const MeetMetric = createPattern(MeetMetricView)
