import { createPattern } from './patterns/Pattern'
import { FieldReportView } from './patterns/views/FieldReport'

export type { FieldReportProps } from './patterns/views/FieldReport'

/** Export report / On-site service. */
export const FieldReport = createPattern(FieldReportView)
