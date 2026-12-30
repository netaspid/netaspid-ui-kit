import { createPattern } from './patterns/Pattern'
import { OnboardKanbanLaneView } from './patterns/views/OnboardKanbanLane'

export type { OnboardKanbanLaneProps } from './patterns/views/OnboardKanbanLane'

/** Queue / Staff adaptation. */
export const OnboardKanbanLane = createPattern(OnboardKanbanLaneView)
