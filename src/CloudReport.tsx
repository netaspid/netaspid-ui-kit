import { createPattern } from './patterns/Pattern'
import { CloudReportView } from './patterns/views/CloudReport'

export type { CloudReportProps } from './patterns/views/CloudReport'

/** Export report / Cloud resources. */
export const CloudReport = createPattern(CloudReportView)
