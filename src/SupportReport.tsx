import { createPattern } from './patterns/Pattern'
import { SupportReportView } from './patterns/views/SupportReport'

export type { SupportReportProps } from './patterns/views/SupportReport'

/** Export report / Support. */
export const SupportReport = createPattern(SupportReportView)
