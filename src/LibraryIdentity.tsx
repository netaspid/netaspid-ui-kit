import { createPattern } from './patterns/Pattern'
import { LibraryIdentityView } from './patterns/views/LibraryIdentity'

export type { LibraryIdentityProps } from './patterns/views/LibraryIdentity'

/** Item details / Library. */
export const LibraryIdentity = createPattern(LibraryIdentityView)
