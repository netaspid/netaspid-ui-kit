import { createPattern } from './patterns/Pattern'
import { MeetThresholdView } from './patterns/views/MeetThreshold'

export type { MeetThresholdProps } from './patterns/views/MeetThreshold'

/** Threshold check / Negotiating. */
export const MeetThreshold = createPattern(MeetThresholdView)
