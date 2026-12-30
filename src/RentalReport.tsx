import { createPattern } from './patterns/Pattern'
import { RentalReportView } from './patterns/views/RentalReport'

export type { RentalReportProps } from './patterns/views/RentalReport'

/** Export report / Rental of equipment. */
export const RentalReport = createPattern(RentalReportView)
