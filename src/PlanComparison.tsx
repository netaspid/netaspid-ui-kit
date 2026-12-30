import { createPattern } from './patterns/Pattern'
import { PlanComparisonView } from './patterns/views/PlanComparison'

export type { PlanComparisonProps } from './patterns/views/PlanComparison'

/** Tariff comparison. */
export const PlanComparison = createPattern(PlanComparisonView)
