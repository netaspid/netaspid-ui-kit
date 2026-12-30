import { createPattern } from './patterns/Pattern'
import { FloorPlanView } from './patterns/views/FloorPlan'

export type { FloorPlanProps } from './patterns/views/FloorPlan'

/** Plan of premises. */
export const FloorPlan = createPattern(FloorPlanView)
