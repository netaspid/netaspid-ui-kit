import { createPattern } from './patterns/Pattern'
import { GlobalSearchView } from './patterns/views/GlobalSearch'

export type { GlobalSearchProps } from './patterns/views/GlobalSearch'

/** Search by section. */
export const GlobalSearch = createPattern(GlobalSearchView)
