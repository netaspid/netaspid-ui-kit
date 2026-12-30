import { createPattern } from './patterns/Pattern'
import { StreamReportView } from './patterns/views/StreamReport'

export type { StreamReportProps } from './patterns/views/StreamReport'

/** Export report / Streaming. */
export const StreamReport = createPattern(StreamReportView)
