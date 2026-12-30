import { createPattern } from './patterns/Pattern'
import { EmptySearchView } from './patterns/views/EmptySearch'

export type { EmptySearchProps } from './patterns/views/EmptySearch'

/** Empty search result. */
export const EmptySearch = createPattern(EmptySearchView)
