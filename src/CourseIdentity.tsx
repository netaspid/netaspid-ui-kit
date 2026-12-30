import { createPattern } from './patterns/Pattern'
import { CourseIdentityView } from './patterns/views/CourseIdentity'

export type { CourseIdentityProps } from './patterns/views/CourseIdentity'

/** Item details / Online learning. */
export const CourseIdentity = createPattern(CourseIdentityView)
