import { createPattern } from './patterns/Pattern'
import { SupportKanbanLaneView } from './patterns/views/SupportKanbanLane'

export type { SupportKanbanLaneProps } from './patterns/views/SupportKanbanLane'

/** Queue / Support. */
export const SupportKanbanLane = createPattern(SupportKanbanLaneView)
