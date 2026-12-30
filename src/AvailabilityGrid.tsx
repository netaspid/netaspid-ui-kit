import { createPattern } from './patterns/Pattern'
import { AvailabilityGridView } from './patterns/views/AvailabilityGrid'

export type { AvailabilityGridProps } from './patterns/views/AvailabilityGrid'

/** Availability grid. */
export const AvailabilityGrid = createPattern(AvailabilityGridView)
