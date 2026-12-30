import { createPattern } from './patterns/Pattern'
import { CloudCapacitySegmentsView } from './patterns/views/CloudCapacitySegments'

export type { CloudCapacitySegmentsProps } from './patterns/views/CloudCapacitySegments'

/** Structure / Cloud resources. */
export const CloudCapacitySegments = createPattern(CloudCapacitySegmentsView)
