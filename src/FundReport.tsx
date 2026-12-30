import { createPattern } from './patterns/Pattern'
import { FundReportView } from './patterns/views/FundReport'

export type { FundReportProps } from './patterns/views/FundReport'

/** Export report / Charity. */
export const FundReport = createPattern(FundReportView)
