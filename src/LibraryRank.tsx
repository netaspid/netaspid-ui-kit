import { createPattern } from './patterns/Pattern'
import { LibraryRankView } from './patterns/views/LibraryRank'

export type { LibraryRankProps } from './patterns/views/LibraryRank'

/** Ranking / Library. */
export const LibraryRank = createPattern(LibraryRankView)
