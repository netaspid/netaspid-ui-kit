import { createPattern } from './patterns/Pattern'
import { MunicipalResourceTimelineView } from './patterns/views/MunicipalResourceTimeline'

export type { MunicipalResourceTimelineProps } from './patterns/views/MunicipalResourceTimeline'

/** Deadline / Urban services. */
export const MunicipalResourceTimeline = createPattern(MunicipalResourceTimelineView)
