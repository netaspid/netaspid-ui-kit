import { createPattern } from './patterns/Pattern'
import { WorkshopReportView } from './patterns/views/WorkshopReport'

export type { WorkshopReportProps } from './patterns/views/WorkshopReport'

/** Export report / Production. */
export const WorkshopReport = createPattern(WorkshopReportView)
