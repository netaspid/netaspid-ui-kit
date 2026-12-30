import { createPattern } from './patterns/Pattern'
import { RecruitSignalView } from './patterns/views/RecruitSignal'

export type { RecruitSignalProps } from './patterns/views/RecruitSignal'

/** Analytics dashboard / Staff selection. */
export const RecruitSignal = createPattern(RecruitSignalView)
