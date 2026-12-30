import { createPattern } from './patterns/Pattern'
import { ContentKanbanLaneView } from './patterns/views/ContentKanbanLane'

export type { ContentKanbanLaneProps } from './patterns/views/ContentKanbanLane'

/** Queue / Editorial. */
export const ContentKanbanLane = createPattern(ContentKanbanLaneView)
