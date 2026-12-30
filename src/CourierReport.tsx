import { createPattern } from './patterns/Pattern'
import { CourierReportView } from './patterns/views/CourierReport'

export type { CourierReportProps } from './patterns/views/CourierReport'

/** Export report / Courier delivery. */
export const CourierReport = createPattern(CourierReportView)
