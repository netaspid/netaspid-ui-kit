import { createPattern } from './patterns/Pattern'
import { RecruitPriorityPickerView } from './patterns/views/RecruitPriorityPicker'

export type { RecruitPriorityPickerProps } from './patterns/views/RecruitPriorityPicker'

/** Priority / Staff selection. */
export const RecruitPriorityPicker = createPattern(RecruitPriorityPickerView)
