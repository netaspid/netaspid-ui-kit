import { createPattern } from './patterns/Pattern'
import { WaterReportView } from './patterns/views/WaterReport'

export type { WaterReportProps } from './patterns/views/WaterReport'

/** Export report / Water supply. */
export const WaterReport = createPattern(WaterReportView)
