import { createPattern } from './patterns/Pattern'
import { MunicipalKanbanLaneView } from './patterns/views/MunicipalKanbanLane'

export type { MunicipalKanbanLaneProps } from './patterns/views/MunicipalKanbanLane'

/** Queue / Urban services. */
export const MunicipalKanbanLane = createPattern(MunicipalKanbanLaneView)
