import { createPattern } from './patterns/Pattern'
import { ParkingReportView } from './patterns/views/ParkingReport'

export type { ParkingReportProps } from './patterns/views/ParkingReport'

/** Export report / Parking. */
export const ParkingReport = createPattern(ParkingReportView)
