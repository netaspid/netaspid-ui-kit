import { createPattern } from './patterns/Pattern'
import { MeetIdentityView } from './patterns/views/MeetIdentity'

export type { MeetIdentityProps } from './patterns/views/MeetIdentity'

/** Item details / Negotiating. */
export const MeetIdentity = createPattern(MeetIdentityView)
