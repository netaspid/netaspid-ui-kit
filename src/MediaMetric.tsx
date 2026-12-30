import { createPattern } from './patterns/Pattern'
import { MediaMetricView } from './patterns/views/MediaMetric'

export type { MediaMetricProps } from './patterns/views/MediaMetric'

/** Period indicator / Media planning. */
export const MediaMetric = createPattern(MediaMetricView)
