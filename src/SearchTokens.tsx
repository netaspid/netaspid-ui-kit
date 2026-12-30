import { createPattern } from './patterns/Pattern'
import { SearchTokensView } from './patterns/views/SearchTokens'

export type { SearchTokensProps } from './patterns/views/SearchTokens'

/** Token request. */
export const SearchTokens = createPattern(SearchTokensView)
