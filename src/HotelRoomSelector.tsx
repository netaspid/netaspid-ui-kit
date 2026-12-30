import { createPattern } from './patterns/Pattern'
import { HotelRoomSelectorView } from './patterns/views/HotelRoomSelector'

export type { HotelRoomSelectorProps } from './patterns/views/HotelRoomSelector'

/** Premises / Hotels. */
export const HotelRoomSelector = createPattern(HotelRoomSelectorView)
