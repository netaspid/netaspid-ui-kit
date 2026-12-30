import { createPattern } from './patterns/Pattern'
import { RecruitOwnerView } from './patterns/views/RecruitOwner'

export type { RecruitOwnerProps } from './patterns/views/RecruitOwner'

/** Assignee selection / Staff selection. */
export const RecruitOwner = createPattern(RecruitOwnerView)
