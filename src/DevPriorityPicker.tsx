import { createPattern } from './patterns/Pattern'
import { DevPriorityPickerView } from './patterns/views/DevPriorityPicker'

export type { DevPriorityPickerProps } from './patterns/views/DevPriorityPicker'

/** Priority / Development of software. */
export const DevPriorityPicker = createPattern(DevPriorityPickerView)
