import { createPattern } from './patterns/Pattern'
import { MeetLookupView } from './patterns/views/MeetLookup'

export type { MeetLookupProps } from './patterns/views/MeetLookup'

/** Item lookup / Negotiating. */
export const MeetLookup = createPattern(MeetLookupView)
