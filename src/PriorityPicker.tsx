import { createPattern } from './patterns/Pattern'
import { PriorityPickerView } from './patterns/views/PriorityPicker'

export type { PriorityPickerProps } from './patterns/views/PriorityPicker'

/** Priority. */
export const PriorityPicker = createPattern(PriorityPickerView)
