import { createPattern } from './patterns/Pattern'
import { MovePriorityPickerView } from './patterns/views/MovePriorityPicker'

export type { MovePriorityPickerProps } from './patterns/views/MovePriorityPicker'

/** Urgentness / Relocations. */
export const MovePriorityPicker = createPattern(MovePriorityPickerView)
