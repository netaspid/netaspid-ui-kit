import { createPattern } from './patterns/Pattern'
import { LibraryStageFacetView } from './patterns/views/LibraryStageFacet'

export type { LibraryStageFacetProps } from './patterns/views/LibraryStageFacet'

/** Stage filter / Library. */
export const LibraryStageFacet = createPattern(LibraryStageFacetView)
