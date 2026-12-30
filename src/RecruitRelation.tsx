import { createPattern } from './patterns/Pattern'
import { RecruitRelationView } from './patterns/views/RecruitRelation'

export type { RecruitRelationProps } from './patterns/views/RecruitRelation'

/** Related item / Staff selection. */
export const RecruitRelation = createPattern(RecruitRelationView)
