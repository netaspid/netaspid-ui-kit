import { createPattern } from './patterns/Pattern'
import { RecruitKanbanLaneView } from './patterns/views/RecruitKanbanLane'

export type { RecruitKanbanLaneProps } from './patterns/views/RecruitKanbanLane'

/** Queue / Staff selection. */
export const RecruitKanbanLane = createPattern(RecruitKanbanLaneView)
