import { createPattern } from './patterns/Pattern'
import { FilterTabsView } from './patterns/views/FilterTabs'

export type { FilterTabsProps } from './patterns/views/FilterTabs'

/** Section filters. */
export const FilterTabs = createPattern(FilterTabsView)
