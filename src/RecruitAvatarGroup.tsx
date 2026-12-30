import { createPattern } from './patterns/Pattern'
import { RecruitAvatarGroupView } from './patterns/views/RecruitAvatarGroup'

export type { RecruitAvatarGroupProps } from './patterns/views/RecruitAvatarGroup'

/** Team / Staff selection. */
export const RecruitAvatarGroup = createPattern(RecruitAvatarGroupView)
