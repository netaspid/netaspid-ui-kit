import { createPattern } from './patterns/Pattern'
import { ContractMetricView } from './patterns/views/ContractMetric'

export type { ContractMetricProps } from './patterns/views/ContractMetric'

/** Period indicator / Contracts. */
export const ContractMetric = createPattern(ContractMetricView)
