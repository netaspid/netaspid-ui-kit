import { createPattern } from './patterns/Pattern'
import { PrintReportView } from './patterns/views/PrintReport'

export type { PrintReportProps } from './patterns/views/PrintReport'

/** Export report / Printing. */
export const PrintReport = createPattern(PrintReportView)
