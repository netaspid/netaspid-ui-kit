import { createPattern } from './patterns/Pattern'
import { ResourcePlannerView } from './patterns/views/ResourcePlanner'

export type { ResourcePlannerProps } from './patterns/views/ResourcePlanner'

/** Resource bookings. */
export const ResourcePlanner = createPattern(ResourcePlannerView)
