import { createPattern } from './patterns/Pattern'
import { AccountReportView } from './patterns/views/AccountReport'

export type { AccountReportProps } from './patterns/views/AccountReport'

/** Export report / Banking. */
export const AccountReport = createPattern(AccountReportView)
