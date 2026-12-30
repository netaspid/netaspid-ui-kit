import { createPattern } from './patterns/Pattern'
import { AuthorRankView } from './patterns/views/AuthorRank'

export type { AuthorRankProps } from './patterns/views/AuthorRank'

/** Ranking / Publisher. */
export const AuthorRank = createPattern(AuthorRankView)
