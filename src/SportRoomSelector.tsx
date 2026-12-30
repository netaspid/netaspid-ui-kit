import { createPattern } from './patterns/Pattern'
import { SportRoomSelectorView } from './patterns/views/SportRoomSelector'

export type { SportRoomSelectorProps } from './patterns/views/SportRoomSelector'

/** Premises / Sports clubs. */
export const SportRoomSelector = createPattern(SportRoomSelectorView)
