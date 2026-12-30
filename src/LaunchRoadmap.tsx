import { createPattern } from './patterns/Pattern'
import { LaunchRoadmapView } from './patterns/views/LaunchRoadmap'

export type { LaunchRoadmapProps } from './patterns/views/LaunchRoadmap'

/** Launch plan. */
export const LaunchRoadmap = createPattern(LaunchRoadmapView)
