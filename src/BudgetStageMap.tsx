import { createPattern } from './patterns/Pattern'
import { BudgetStageMapView } from './patterns/views/BudgetStageMap'

export type { BudgetStageMapProps } from './patterns/views/BudgetStageMap'

/** Transition matrix / Budget planning. */
export const BudgetStageMap = createPattern(BudgetStageMapView)
