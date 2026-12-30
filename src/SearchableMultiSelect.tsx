import { createPattern } from './patterns/Pattern'
import { SearchableMultiSelectView } from './patterns/views/SearchableMultiSelect'

export type { SearchableMultiSelectProps } from './patterns/views/SearchableMultiSelect'

/** Search and a few meanings. */
export const SearchableMultiSelect = createPattern(SearchableMultiSelectView)
