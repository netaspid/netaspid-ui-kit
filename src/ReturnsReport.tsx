import { createPattern } from './patterns/Pattern'
import { ReturnsReportView } from './patterns/views/ReturnsReport'

export type { ReturnsReportProps } from './patterns/views/ReturnsReport'

/** Export report / Reverse logistics. */
export const ReturnsReport = createPattern(ReturnsReportView)
