import { createPattern } from './patterns/Pattern'
import { CourseStageMapView } from './patterns/views/CourseStageMap'

export type { CourseStageMapProps } from './patterns/views/CourseStageMap'

/** Transition matrix / Online learning. */
export const CourseStageMap = createPattern(CourseStageMapView)
