import { createPattern } from './patterns/Pattern'
import { FileQueueView } from './patterns/views/FileQueue'

export type { FileQueueProps } from './patterns/views/FileQueue'

/** Loading queue. */
export const FileQueue = createPattern(FileQueueView)
