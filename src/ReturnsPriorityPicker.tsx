import { createPattern } from './patterns/Pattern'
import { ReturnsPriorityPickerView } from './patterns/views/ReturnsPriorityPicker'

export type { ReturnsPriorityPickerProps } from './patterns/views/ReturnsPriorityPicker'

/** Urgentness / Reverse logistics. */
export const ReturnsPriorityPicker = createPattern(ReturnsPriorityPickerView)
