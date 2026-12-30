import { createPattern } from './patterns/Pattern'
import { CoursePairView } from './patterns/views/CoursePair'

export type { CoursePairProps } from './patterns/views/CoursePair'

/** Record comparison / Online learning. */
export const CoursePair = createPattern(CoursePairView)
