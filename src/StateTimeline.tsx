import { createPattern } from './patterns/Pattern'
import { StateTimelineView } from './patterns/views/StateTimeline'

export type { StateTimelineProps } from './patterns/views/StateTimeline'

/** History of states. */
export const StateTimeline = createPattern(StateTimelineView)
