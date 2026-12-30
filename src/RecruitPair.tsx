import { createPattern } from './patterns/Pattern'
import { RecruitPairView } from './patterns/views/RecruitPair'

export type { RecruitPairProps } from './patterns/views/RecruitPair'

/** Record comparison / Staff selection. */
export const RecruitPair = createPattern(RecruitPairView)
