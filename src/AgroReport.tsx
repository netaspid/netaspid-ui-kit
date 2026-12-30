import { createPattern } from './patterns/Pattern'
import { AgroReportView } from './patterns/views/AgroReport'

export type { AgroReportProps } from './patterns/views/AgroReport'

/** Export report / Greenhouses. */
export const AgroReport = createPattern(AgroReportView)
