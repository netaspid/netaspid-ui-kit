import { createPattern } from './patterns/Pattern'
import { StepChartView } from './patterns/views/StepChart'

export type { StepChartProps } from './patterns/views/StepChart'

/** Step-by-step schedule. */
export const StepChart = createPattern(StepChartView)
