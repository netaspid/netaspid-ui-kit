import { createPattern } from './patterns/Pattern'
import { RecruitIdentityView } from './patterns/views/RecruitIdentity'

export type { RecruitIdentityProps } from './patterns/views/RecruitIdentity'

/** Item details / Staff selection. */
export const RecruitIdentity = createPattern(RecruitIdentityView)
