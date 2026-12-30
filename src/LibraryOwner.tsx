import { createPattern } from './patterns/Pattern'
import { LibraryOwnerView } from './patterns/views/LibraryOwner'

export type { LibraryOwnerProps } from './patterns/views/LibraryOwner'

/** Assignee selection / Library. */
export const LibraryOwner = createPattern(LibraryOwnerView)
