import { createPattern } from './patterns/Pattern'
import { TowerReportView } from './patterns/views/TowerReport'

export type { TowerReportProps } from './patterns/views/TowerReport'

/** Export report / Telecom. */
export const TowerReport = createPattern(TowerReportView)
