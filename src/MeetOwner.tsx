import { createPattern } from './patterns/Pattern'
import { MeetOwnerView } from './patterns/views/MeetOwner'

export type { MeetOwnerProps } from './patterns/views/MeetOwner'

/** Assignee selection / Negotiating. */
export const MeetOwner = createPattern(MeetOwnerView)
