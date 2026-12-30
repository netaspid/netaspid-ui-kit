import { createPattern } from './patterns/Pattern'
import { RecruitStatusActionView } from './patterns/views/RecruitStatusAction'

export type { RecruitStatusActionProps } from './patterns/views/RecruitStatusAction'

/** Status action / Staff selection. */
export const RecruitStatusAction = createPattern(RecruitStatusActionView)
