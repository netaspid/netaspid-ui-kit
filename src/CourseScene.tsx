import { createPattern } from './patterns/Pattern'
import { CourseSceneView } from './patterns/views/CourseScene'

export type { CourseSceneProps } from './patterns/views/CourseScene'

/** Recruitment of a group for the course. */
export const CourseScene = createPattern(CourseSceneView)
