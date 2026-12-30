import { createPattern } from './patterns/Pattern'
import { PrintKanbanLaneView } from './patterns/views/PrintKanbanLane'

export type { PrintKanbanLaneProps } from './patterns/views/PrintKanbanLane'

/** Queue / Printing. */
export const PrintKanbanLane = createPattern(PrintKanbanLaneView)
