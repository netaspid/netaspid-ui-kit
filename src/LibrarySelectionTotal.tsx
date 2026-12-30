import { createPattern } from './patterns/Pattern'
import { LibrarySelectionTotalView } from './patterns/views/LibrarySelectionTotal'

export type { LibrarySelectionTotalProps } from './patterns/views/LibrarySelectionTotal'

/** Selection total / Library. */
export const LibrarySelectionTotal = createPattern(LibrarySelectionTotalView)
