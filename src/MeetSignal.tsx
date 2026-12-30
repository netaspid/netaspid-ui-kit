import { createPattern } from './patterns/Pattern'
import { MeetSignalView } from './patterns/views/MeetSignal'

export type { MeetSignalProps } from './patterns/views/MeetSignal'

/** Analytics dashboard / Negotiating. */
export const MeetSignal = createPattern(MeetSignalView)
