import { createPattern } from './patterns/Pattern'
import { ErrorSummaryView } from './patterns/views/ErrorSummary'

export type { ErrorSummaryProps } from './patterns/views/ErrorSummary'

/** Summary of errors. */
export const ErrorSummary = createPattern(ErrorSummaryView)
