import { createPattern } from './patterns/Pattern'
import { DevReportView } from './patterns/views/DevReport'

export type { DevReportProps } from './patterns/views/DevReport'

/** Export report / Development of software. */
export const DevReport = createPattern(DevReportView)
