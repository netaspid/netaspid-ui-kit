import { createPattern } from './patterns/Pattern'
import { CourseOwnerView } from './patterns/views/CourseOwner'

export type { CourseOwnerProps } from './patterns/views/CourseOwner'

/** Assignee selection / Online learning. */
export const CourseOwner = createPattern(CourseOwnerView)
