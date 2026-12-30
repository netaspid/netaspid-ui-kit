import { createPattern } from './patterns/Pattern'
import { EstateReportView } from './patterns/views/EstateReport'

export type { EstateReportProps } from './patterns/views/EstateReport'

/** Export report / Real estate. */
export const EstateReport = createPattern(EstateReportView)
