import { createPattern } from './patterns/Pattern'
import { ExpenseStageFacetView } from './patterns/views/ExpenseStageFacet'

export type { ExpenseStageFacetProps } from './patterns/views/ExpenseStageFacet'

/** Stage filter / Advance reports. */
export const ExpenseStageFacet = createPattern(ExpenseStageFacetView)
