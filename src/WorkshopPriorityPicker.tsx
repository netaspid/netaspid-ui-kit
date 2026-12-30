import { createPattern } from './patterns/Pattern'
import { WorkshopPriorityPickerView } from './patterns/views/WorkshopPriorityPicker'

export type { WorkshopPriorityPickerProps } from './patterns/views/WorkshopPriorityPicker'

/** Priority / Production. */
export const WorkshopPriorityPicker = createPattern(WorkshopPriorityPickerView)
