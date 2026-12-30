import { createPattern } from './patterns/Pattern'
import { FieldPriorityPickerView } from './patterns/views/FieldPriorityPicker'

export type { FieldPriorityPickerProps } from './patterns/views/FieldPriorityPicker'

/** Urgentness / On-site service. */
export const FieldPriorityPicker = createPattern(FieldPriorityPickerView)
