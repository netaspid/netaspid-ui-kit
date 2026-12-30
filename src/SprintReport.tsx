import { createPattern } from './patterns/Pattern'
import { SprintReportView } from './patterns/views/SprintReport'

export type { SprintReportProps } from './patterns/views/SprintReport'

/** Export report / Team resources. */
export const SprintReport = createPattern(SprintReportView)
