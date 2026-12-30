import { createPattern } from './patterns/Pattern'
import { MeetChangesView } from './patterns/views/MeetChanges'

export type { MeetChangesProps } from './patterns/views/MeetChanges'

/** Change preview / Negotiating. */
export const MeetChanges = createPattern(MeetChangesView)
