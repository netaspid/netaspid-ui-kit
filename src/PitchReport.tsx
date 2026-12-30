import { createPattern } from './patterns/Pattern'
import { PitchReportView } from './patterns/views/PitchReport'

export type { PitchReportProps } from './patterns/views/PitchReport'

/** Export report / Advertising agency. */
export const PitchReport = createPattern(PitchReportView)
