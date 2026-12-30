import { createPattern } from './patterns/Pattern'
import { MeetShareView } from './patterns/views/MeetShare'

export type { MeetShareProps } from './patterns/views/MeetShare'

/** Metric breakdown / Negotiating. */
export const MeetShare = createPattern(MeetShareView)
