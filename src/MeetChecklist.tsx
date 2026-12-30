import { createPattern } from './patterns/Pattern'
import { MeetChecklistView } from './patterns/views/MeetChecklist'

export type { MeetChecklistProps } from './patterns/views/MeetChecklist'

/** Completeness check / Negotiating. */
export const MeetChecklist = createPattern(MeetChecklistView)
