import { createPattern } from './patterns/Pattern'
import { FilterConditionView } from './patterns/views/FilterCondition'

export type { FilterConditionProps } from './patterns/views/FilterCondition'

/** The numerical filter rule. */
export const FilterCondition = createPattern(FilterConditionView)
