import { createPattern } from './patterns/Pattern'
import { SupportPriorityPickerView } from './patterns/views/SupportPriorityPicker'

export type { SupportPriorityPickerProps } from './patterns/views/SupportPriorityPicker'

/** Priority / Support. */
export const SupportPriorityPicker = createPattern(SupportPriorityPickerView)
