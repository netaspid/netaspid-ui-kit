import { createPattern } from './patterns/Pattern'
import { GarageReportView } from './patterns/views/GarageReport'

export type { GarageReportProps } from './patterns/views/GarageReport'

/** Export report / Autoservice. */
export const GarageReport = createPattern(GarageReportView)
