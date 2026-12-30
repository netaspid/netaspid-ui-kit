import { createPattern } from './patterns/Pattern'
import { MediaReportView } from './patterns/views/MediaReport'

export type { MediaReportProps } from './patterns/views/MediaReport'

/** Export report / Media planning. */
export const MediaReport = createPattern(MediaReportView)
