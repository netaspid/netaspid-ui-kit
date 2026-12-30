import { createPattern } from './patterns/Pattern'
import { FulfillPriorityPickerView } from './patterns/views/FulfillPriorityPicker'

export type { FulfillPriorityPickerProps } from './patterns/views/FulfillPriorityPicker'

/** Urgentness / Warehouse and equipment. */
export const FulfillPriorityPicker = createPattern(FulfillPriorityPickerView)
