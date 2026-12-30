import { createPattern } from './patterns/Pattern'
import { CourseRoomSelectorView } from './patterns/views/CourseRoomSelector'

export type { CourseRoomSelectorProps } from './patterns/views/CourseRoomSelector'

/** Premises / Online learning. */
export const CourseRoomSelector = createPattern(CourseRoomSelectorView)
