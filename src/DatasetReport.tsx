import { createPattern } from './patterns/Pattern'
import { DatasetReportView } from './patterns/views/DatasetReport'

export type { DatasetReportProps } from './patterns/views/DatasetReport'

/** Export report / Data markup. */
export const DatasetReport = createPattern(DatasetReportView)
