import { createPattern } from './patterns/Pattern'
import { ChurnRiskView } from './patterns/views/ChurnRisk'

export type { ChurnRiskProps } from './patterns/views/ChurnRisk'

/** Risk of outflow. */
export const ChurnRisk = createPattern(ChurnRiskView)
