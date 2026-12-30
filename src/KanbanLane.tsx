import { createPattern } from './patterns/Pattern'
import { KanbanLaneView } from './patterns/views/KanbanLane'

export type { KanbanLaneProps } from './patterns/views/KanbanLane'

/** Kanban’s path. */
export const KanbanLane = createPattern(KanbanLaneView)
