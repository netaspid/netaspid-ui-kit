import { createPattern } from './patterns/Pattern'
import { PolicyReportView } from './patterns/views/PolicyReport'

export type { PolicyReportProps } from './patterns/views/PolicyReport'

/** Export report / Insurance. */
export const PolicyReport = createPattern(PolicyReportView)
