import { createPattern } from './patterns/Pattern'
import { MeetReportView } from './patterns/views/MeetReport'

export type { MeetReportProps } from './patterns/views/MeetReport'

/** Export report / Negotiating. */
export const MeetReport = createPattern(MeetReportView)
