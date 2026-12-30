import { createPattern } from './patterns/Pattern'
import { TableReportView } from './patterns/views/TableReport'

export type { TableReportProps } from './patterns/views/TableReport'

/** Export report / Restaurant. */
export const TableReport = createPattern(TableReportView)
