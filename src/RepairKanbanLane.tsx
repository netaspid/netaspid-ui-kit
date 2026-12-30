import { createPattern } from './patterns/Pattern'
import { RepairKanbanLaneView } from './patterns/views/RepairKanbanLane'

export type { RepairKanbanLaneProps } from './patterns/views/RepairKanbanLane'

/** Queue / Repair of machinery. */
export const RepairKanbanLane = createPattern(RepairKanbanLaneView)
