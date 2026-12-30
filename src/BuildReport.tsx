import { createPattern } from './patterns/Pattern'
import { BuildReportView } from './patterns/views/BuildReport'

export type { BuildReportProps } from './patterns/views/BuildReport'

/** Export report / Assembling systems. */
export const BuildReport = createPattern(BuildReportView)
