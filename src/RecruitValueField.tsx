import { createPattern } from './patterns/Pattern'
import { RecruitValueFieldView } from './patterns/views/RecruitValueField'

export type { RecruitValueFieldProps } from './patterns/views/RecruitValueField'

/** Baseline deviation / Staff selection. */
export const RecruitValueField = createPattern(RecruitValueFieldView)
