import { createPattern } from './patterns/Pattern'
import { CourierPriorityPickerView } from './patterns/views/CourierPriorityPicker'

export type { CourierPriorityPickerProps } from './patterns/views/CourierPriorityPicker'

/** Urgentness / Courier delivery. */
export const CourierPriorityPicker = createPattern(CourierPriorityPickerView)
