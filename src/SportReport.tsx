import { createPattern } from './patterns/Pattern'
import { SportReportView } from './patterns/views/SportReport'

export type { SportReportProps } from './patterns/views/SportReport'

/** Export report / Sports clubs. */
export const SportReport = createPattern(SportReportView)
