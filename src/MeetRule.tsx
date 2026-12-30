import { createPattern } from './patterns/Pattern'
import { MeetRuleView } from './patterns/views/MeetRule'

export type { MeetRuleProps } from './patterns/views/MeetRule'

/** Selection rule / Negotiating. */
export const MeetRule = createPattern(MeetRuleView)
