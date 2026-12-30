import { createPattern } from './patterns/Pattern'
import { RoomSwitcherView } from './patterns/views/RoomSwitcher'

export type { RoomSwitcherProps } from './patterns/views/RoomSwitcher'

/** Choosing a room. */
export const RoomSwitcher = createPattern(RoomSwitcherView)
