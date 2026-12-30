import { createPattern } from './patterns/Pattern'
import { MeetRelationView } from './patterns/views/MeetRelation'

export type { MeetRelationProps } from './patterns/views/MeetRelation'

/** Related item / Negotiating. */
export const MeetRelation = createPattern(MeetRelationView)
