import { createPattern } from './patterns/Pattern'
import { BudgetStageFacetView } from './patterns/views/BudgetStageFacet'

export type { BudgetStageFacetProps } from './patterns/views/BudgetStageFacet'

/** Stage filter / Budget planning. */
export const BudgetStageFacet = createPattern(BudgetStageFacetView)
