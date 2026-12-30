import { createPattern } from './patterns/Pattern'
import { CourseTransferView } from './patterns/views/CourseTransfer'

export type { CourseTransferProps } from './patterns/views/CourseTransfer'

/** Ownership transfer / Online learning. */
export const CourseTransfer = createPattern(CourseTransferView)
