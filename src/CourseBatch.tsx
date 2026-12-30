import { createPattern } from './patterns/Pattern'
import { CourseBatchView } from './patterns/views/CourseBatch'

export type { CourseBatchProps } from './patterns/views/CourseBatch'

/** Batch operation / Online learning. */
export const CourseBatch = createPattern(CourseBatchView)
