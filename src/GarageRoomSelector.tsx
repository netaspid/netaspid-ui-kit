import { createPattern } from './patterns/Pattern'
import { GarageRoomSelectorView } from './patterns/views/GarageRoomSelector'

export type { GarageRoomSelectorProps } from './patterns/views/GarageRoomSelector'

/** Premises / Autoservice. */
export const GarageRoomSelector = createPattern(GarageRoomSelectorView)
