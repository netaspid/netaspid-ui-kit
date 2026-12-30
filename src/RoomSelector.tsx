import { createPattern } from './patterns/Pattern'
import { RoomSelectorView } from './patterns/views/RoomSelector'

export type { RoomSelectorProps } from './patterns/views/RoomSelector'

/** Choice of negotiation. */
export const RoomSelector = createPattern(RoomSelectorView)
