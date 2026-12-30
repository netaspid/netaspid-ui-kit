import { createPattern } from './patterns/Pattern'
import { FleetReportView } from './patterns/views/FleetReport'

export type { FleetReportProps } from './patterns/views/FleetReport'

/** Export report / Fleet management. */
export const FleetReport = createPattern(FleetReportView)
