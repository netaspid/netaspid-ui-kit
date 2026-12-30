import { createPattern } from './patterns/Pattern'
import { RailPriorityPickerView } from './patterns/views/RailPriorityPicker'

export type { RailPriorityPickerProps } from './patterns/views/RailPriorityPicker'

/** Urgentness / The railway. */
export const RailPriorityPicker = createPattern(RailPriorityPickerView)
