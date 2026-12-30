import { createPattern } from './patterns/Pattern'
import { MeetPairView } from './patterns/views/MeetPair'

export type { MeetPairProps } from './patterns/views/MeetPair'

/** Record comparison / Negotiating. */
export const MeetPair = createPattern(MeetPairView)
