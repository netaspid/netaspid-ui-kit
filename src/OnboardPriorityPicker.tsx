import { createPattern } from './patterns/Pattern'
import { OnboardPriorityPickerView } from './patterns/views/OnboardPriorityPicker'

export type { OnboardPriorityPickerProps } from './patterns/views/OnboardPriorityPicker'

/** Priority / Staff adaptation. */
export const OnboardPriorityPicker = createPattern(OnboardPriorityPickerView)
