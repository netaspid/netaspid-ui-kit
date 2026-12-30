import { createPattern } from './patterns/Pattern'
import { MeetStatusActionView } from './patterns/views/MeetStatusAction'

export type { MeetStatusActionProps } from './patterns/views/MeetStatusAction'

/** Status action / Negotiating. */
export const MeetStatusAction = createPattern(MeetStatusActionView)
