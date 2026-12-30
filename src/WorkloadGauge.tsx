import { createPattern } from './patterns/Pattern'
import { WorkloadGaugeView } from './patterns/views/WorkloadGauge'

export type { WorkloadGaugeProps } from './patterns/views/WorkloadGauge'

/** Workload. */
export const WorkloadGauge = createPattern(WorkloadGaugeView)
