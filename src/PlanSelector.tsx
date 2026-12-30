import { createPattern } from './patterns/Pattern'
import { PlanSelectorView } from './patterns/views/PlanSelector'

export type { PlanSelectorProps } from './patterns/views/PlanSelector'

/** Rate selection. */
export const PlanSelector = createPattern(PlanSelectorView)
