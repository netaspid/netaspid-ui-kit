import { createPattern } from './patterns/Pattern'
import { LogTailView } from './patterns/views/LogTail'

export type { LogTailProps } from './patterns/views/LogTail'

/** The flow of events. */
export const LogTail = createPattern(LogTailView)
