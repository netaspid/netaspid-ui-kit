import { createPattern } from './patterns/Pattern'
import { RecruitLookupView } from './patterns/views/RecruitLookup'

export type { RecruitLookupProps } from './patterns/views/RecruitLookup'

/** Item lookup / Staff selection. */
export const RecruitLookup = createPattern(RecruitLookupView)
