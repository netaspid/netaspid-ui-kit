import { createPattern } from './patterns/Pattern'
import { ReadingProgressView } from './patterns/views/ReadingProgress'

export type { ReadingProgressProps } from './patterns/views/ReadingProgress'

/** Progress in reading. */
export const ReadingProgress = createPattern(ReadingProgressView)
