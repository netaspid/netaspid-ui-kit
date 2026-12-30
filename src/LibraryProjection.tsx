import { createPattern } from './patterns/Pattern'
import { LibraryProjectionView } from './patterns/views/LibraryProjection'

export type { LibraryProjectionProps } from './patterns/views/LibraryProjection'

/** Period forecast / Library. */
export const LibraryProjection = createPattern(LibraryProjectionView)
