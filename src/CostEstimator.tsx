import { createPattern } from './patterns/Pattern'
import { CostEstimatorView } from './patterns/views/CostEstimator'

export type { CostEstimatorProps } from './patterns/views/CostEstimator'

/** Cost assessment. */
export const CostEstimator = createPattern(CostEstimatorView)
