import { createPattern } from './patterns/Pattern'
import { RepairPriorityPickerView } from './patterns/views/RepairPriorityPicker'

export type { RepairPriorityPickerProps } from './patterns/views/RepairPriorityPicker'

/** Priority / Repair of machinery. */
export const RepairPriorityPicker = createPattern(RepairPriorityPickerView)
