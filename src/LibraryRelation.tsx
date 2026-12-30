import { createPattern } from './patterns/Pattern'
import { LibraryRelationView } from './patterns/views/LibraryRelation'

export type { LibraryRelationProps } from './patterns/views/LibraryRelation'

/** Related item / Library. */
export const LibraryRelation = createPattern(LibraryRelationView)
