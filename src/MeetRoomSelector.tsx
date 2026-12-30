import { createPattern } from './patterns/Pattern'
import { MeetRoomSelectorView } from './patterns/views/MeetRoomSelector'

export type { MeetRoomSelectorProps } from './patterns/views/MeetRoomSelector'

/** Premises / Negotiating. */
export const MeetRoomSelector = createPattern(MeetRoomSelectorView)
