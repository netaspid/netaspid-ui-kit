import { createPattern } from './patterns/Pattern'
import { AirReportView } from './patterns/views/AirReport'

export type { AirReportProps } from './patterns/views/AirReport'

/** Export report / Air quality. */
export const AirReport = createPattern(AirReportView)
