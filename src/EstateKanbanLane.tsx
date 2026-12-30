import { createPattern } from './patterns/Pattern'
import { EstateKanbanLaneView } from './patterns/views/EstateKanbanLane'

export type { EstateKanbanLaneProps } from './patterns/views/EstateKanbanLane'

/** Queue / Real estate. */
export const EstateKanbanLane = createPattern(EstateKanbanLaneView)
