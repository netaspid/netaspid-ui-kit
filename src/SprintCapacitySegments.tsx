import { createPattern } from './patterns/Pattern'
import { SprintCapacitySegmentsView } from './patterns/views/SprintCapacitySegments'

export type { SprintCapacitySegmentsProps } from './patterns/views/SprintCapacitySegments'

/** Structure / Team resources. */
export const SprintCapacitySegments = createPattern(SprintCapacitySegmentsView)
