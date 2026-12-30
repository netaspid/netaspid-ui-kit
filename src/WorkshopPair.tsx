import { createPattern } from './patterns/Pattern'
import { WorkshopPairView } from './patterns/views/WorkshopPair'

export type { WorkshopPairProps } from './patterns/views/WorkshopPair'

/** Record comparison / Production. */
export const WorkshopPair = createPattern(WorkshopPairView)
