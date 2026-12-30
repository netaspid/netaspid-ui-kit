import { createPattern } from './patterns/Pattern'
import { PrintPriorityPickerView } from './patterns/views/PrintPriorityPicker'

export type { PrintPriorityPickerProps } from './patterns/views/PrintPriorityPicker'

/** Priority / Printing. */
export const PrintPriorityPicker = createPattern(PrintPriorityPickerView)
