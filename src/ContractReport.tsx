import { createPattern } from './patterns/Pattern'
import { ContractReportView } from './patterns/views/ContractReport'

export type { ContractReportProps } from './patterns/views/ContractReport'

/** Export report / Contracts. */
export const ContractReport = createPattern(ContractReportView)
