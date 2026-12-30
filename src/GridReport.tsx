import { createPattern } from './patterns/Pattern'
import { GridReportView } from './patterns/views/GridReport'

export type { GridReportProps } from './patterns/views/GridReport'

/** Export report / The power grid. */
export const GridReport = createPattern(GridReportView)
