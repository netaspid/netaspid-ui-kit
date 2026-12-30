import { createPattern } from './patterns/Pattern'
import { CourseRankView } from './patterns/views/CourseRank'

export type { CourseRankProps } from './patterns/views/CourseRank'

/** Ranking / Online learning. */
export const CourseRank = createPattern(CourseRankView)
