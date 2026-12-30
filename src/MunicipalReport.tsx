import { createPattern } from './patterns/Pattern'
import { MunicipalReportView } from './patterns/views/MunicipalReport'

export type { MunicipalReportProps } from './patterns/views/MunicipalReport'

/** Export report / Urban services. */
export const MunicipalReport = createPattern(MunicipalReportView)
