import { createPattern } from './patterns/Pattern'
import { DevKanbanLaneView } from './patterns/views/DevKanbanLane'

export type { DevKanbanLaneProps } from './patterns/views/DevKanbanLane'

/** Queue / Development of software. */
export const DevKanbanLane = createPattern(DevKanbanLaneView)
