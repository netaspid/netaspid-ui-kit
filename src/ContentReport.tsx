import { createPattern } from './patterns/Pattern'
import { ContentReportView } from './patterns/views/ContentReport'

export type { ContentReportProps } from './patterns/views/ContentReport'

/** Export report / Editorial. */
export const ContentReport = createPattern(ContentReportView)
