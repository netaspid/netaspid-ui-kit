import { createPattern } from './patterns/Pattern'
import { LibraryStatusActionView } from './patterns/views/LibraryStatusAction'

export type { LibraryStatusActionProps } from './patterns/views/LibraryStatusAction'

/** Status action / Library. */
export const LibraryStatusAction = createPattern(LibraryStatusActionView)
