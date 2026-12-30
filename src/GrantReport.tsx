import { createPattern } from './patterns/Pattern'
import { GrantReportView } from './patterns/views/GrantReport'

export type { GrantReportProps } from './patterns/views/GrantReport'

/** Export report / Grants. */
export const GrantReport = createPattern(GrantReportView)
