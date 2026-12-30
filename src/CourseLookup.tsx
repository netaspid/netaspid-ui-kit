import { createPattern } from './patterns/Pattern'
import { CourseLookupView } from './patterns/views/CourseLookup'

export type { CourseLookupProps } from './patterns/views/CourseLookup'

/** Item lookup / Online learning. */
export const CourseLookup = createPattern(CourseLookupView)
