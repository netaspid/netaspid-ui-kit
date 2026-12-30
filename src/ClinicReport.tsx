import { createPattern } from './patterns/Pattern'
import { ClinicReportView } from './patterns/views/ClinicReport'

export type { ClinicReportProps } from './patterns/views/ClinicReport'

/** Export report / Enrollment in the clinic. */
export const ClinicReport = createPattern(ClinicReportView)
