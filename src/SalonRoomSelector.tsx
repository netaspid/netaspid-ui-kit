import { createPattern } from './patterns/Pattern'
import { SalonRoomSelectorView } from './patterns/views/SalonRoomSelector'

export type { SalonRoomSelectorProps } from './patterns/views/SalonRoomSelector'

/** Premises / Salons and services. */
export const SalonRoomSelector = createPattern(SalonRoomSelectorView)
