import { createPattern } from './patterns/Pattern'
import { StudioReportView } from './patterns/views/StudioReport'

export type { StudioReportProps } from './patterns/views/StudioReport'

/** Export report / Photo studios. */
export const StudioReport = createPattern(StudioReportView)
