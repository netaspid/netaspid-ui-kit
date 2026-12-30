import { createPattern } from './patterns/Pattern'
import { MediaCapacitySegmentsView } from './patterns/views/MediaCapacitySegments'

export type { MediaCapacitySegmentsProps } from './patterns/views/MediaCapacitySegments'

/** Structure / Media planning. */
export const MediaCapacitySegments = createPattern(MediaCapacitySegmentsView)
