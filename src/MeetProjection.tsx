import { createPattern } from './patterns/Pattern'
import { MeetProjectionView } from './patterns/views/MeetProjection'

export type { MeetProjectionProps } from './patterns/views/MeetProjection'

/** Period forecast / Negotiating. */
export const MeetProjection = createPattern(MeetProjectionView)
