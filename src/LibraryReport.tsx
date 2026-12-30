import { createPattern } from './patterns/Pattern'
import { LibraryReportView } from './patterns/views/LibraryReport'

export type { LibraryReportProps } from './patterns/views/LibraryReport'

/** Export report / Library. */
export const LibraryReport = createPattern(LibraryReportView)
