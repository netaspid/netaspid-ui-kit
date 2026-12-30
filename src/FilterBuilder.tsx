import { createPattern } from './patterns/Pattern'
import { FilterBuilderView } from './patterns/views/FilterBuilder'

export type { FilterBuilderProps } from './patterns/views/FilterBuilder'

/** Condition designer. */
export const FilterBuilder = createPattern(FilterBuilderView)
