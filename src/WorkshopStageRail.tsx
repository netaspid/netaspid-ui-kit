import { createPattern } from './patterns/Pattern'
import { WorkshopStageRailView } from './patterns/views/WorkshopStageRail'

export type { WorkshopStageRailProps } from './patterns/views/WorkshopStageRail'

/** Transition / Production. */
export const WorkshopStageRail = createPattern(WorkshopStageRailView)
