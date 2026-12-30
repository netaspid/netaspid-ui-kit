import { createPattern } from './patterns/Pattern'
import { ClinicResourceTimelineView } from './patterns/views/ClinicResourceTimeline'

export type { ClinicResourceTimelineProps } from './patterns/views/ClinicResourceTimeline'

/** Timeline / Enrollment in the clinic. */
export const ClinicResourceTimeline = createPattern(ClinicResourceTimelineView)
