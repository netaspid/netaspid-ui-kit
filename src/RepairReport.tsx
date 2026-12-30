import { createPattern } from './patterns/Pattern'
import { RepairReportView } from './patterns/views/RepairReport'

export type { RepairReportProps } from './patterns/views/RepairReport'

/** Export report / Repair of machinery. */
export const RepairReport = createPattern(RepairReportView)
