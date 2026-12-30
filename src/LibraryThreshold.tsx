import { createPattern } from './patterns/Pattern'
import { LibraryThresholdView } from './patterns/views/LibraryThreshold'

export type { LibraryThresholdProps } from './patterns/views/LibraryThreshold'

/** Threshold check / Library. */
export const LibraryThreshold = createPattern(LibraryThresholdView)
