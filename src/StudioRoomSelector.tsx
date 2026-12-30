import { createPattern } from './patterns/Pattern'
import { StudioRoomSelectorView } from './patterns/views/StudioRoomSelector'

export type { StudioRoomSelectorProps } from './patterns/views/StudioRoomSelector'

/** Premises / Photo studios. */
export const StudioRoomSelector = createPattern(StudioRoomSelectorView)
