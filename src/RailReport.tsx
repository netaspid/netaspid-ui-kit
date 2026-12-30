import { createPattern } from './patterns/Pattern'
import { RailReportView } from './patterns/views/RailReport'

export type { RailReportProps } from './patterns/views/RailReport'

/** Export report / The railway. */
export const RailReport = createPattern(RailReportView)
