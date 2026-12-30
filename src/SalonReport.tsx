import { createPattern } from './patterns/Pattern'
import { SalonReportView } from './patterns/views/SalonReport'

export type { SalonReportProps } from './patterns/views/SalonReport'

/** Export report / Salons and services. */
export const SalonReport = createPattern(SalonReportView)
