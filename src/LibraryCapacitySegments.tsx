import { createPattern } from './patterns/Pattern'
import { LibraryCapacitySegmentsView } from './patterns/views/LibraryCapacitySegments'

export type { LibraryCapacitySegmentsProps } from './patterns/views/LibraryCapacitySegments'

/** Structure / Library. */
export const LibraryCapacitySegments = createPattern(LibraryCapacitySegmentsView)
