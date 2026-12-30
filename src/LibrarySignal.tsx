import { createPattern } from './patterns/Pattern'
import { LibrarySignalView } from './patterns/views/LibrarySignal'

export type { LibrarySignalProps } from './patterns/views/LibrarySignal'

/** Analytics dashboard / Library. */
export const LibrarySignal = createPattern(LibrarySignalView)
