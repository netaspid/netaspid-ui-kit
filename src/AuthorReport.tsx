import { createPattern } from './patterns/Pattern'
import { AuthorReportView } from './patterns/views/AuthorReport'

export type { AuthorReportProps } from './patterns/views/AuthorReport'

/** Export report / Publisher. */
export const AuthorReport = createPattern(AuthorReportView)
