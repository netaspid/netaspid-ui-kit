import { createPattern } from './patterns/Pattern'
import { CargoPriorityPickerView } from './patterns/views/CargoPriorityPicker'

export type { CargoPriorityPickerProps } from './patterns/views/CargoPriorityPicker'

/** Urgentness / Transportation. */
export const CargoPriorityPicker = createPattern(CargoPriorityPickerView)
