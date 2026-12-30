import { createPattern } from './patterns/Pattern'
import { RecruitProjectionView } from './patterns/views/RecruitProjection'

export type { RecruitProjectionProps } from './patterns/views/RecruitProjection'

/** Period forecast / Staff selection. */
export const RecruitProjection = createPattern(RecruitProjectionView)
