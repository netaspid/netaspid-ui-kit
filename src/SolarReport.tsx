import { createPattern } from './patterns/Pattern'
import { SolarReportView } from './patterns/views/SolarReport'

export type { SolarReportProps } from './patterns/views/SolarReport'

/** Export report / Solar power. */
export const SolarReport = createPattern(SolarReportView)
