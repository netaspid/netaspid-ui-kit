import { createPattern } from './patterns/Pattern'
import { MeetSelectionTotalView } from './patterns/views/MeetSelectionTotal'

export type { MeetSelectionTotalProps } from './patterns/views/MeetSelectionTotal'

/** Selection total / Negotiating. */
export const MeetSelectionTotal = createPattern(MeetSelectionTotalView)
