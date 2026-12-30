import { createPattern } from './patterns/Pattern'
import { WorkshopKanbanLaneView } from './patterns/views/WorkshopKanbanLane'

export type { WorkshopKanbanLaneProps } from './patterns/views/WorkshopKanbanLane'

/** Queue / Production. */
export const WorkshopKanbanLane = createPattern(WorkshopKanbanLaneView)
