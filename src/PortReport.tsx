import { createPattern } from './patterns/Pattern'
import { PortReportView } from './patterns/views/PortReport'

export type { PortReportProps } from './patterns/views/PortReport'

/** Export report / Maritime logistics. */
export const PortReport = createPattern(PortReportView)
