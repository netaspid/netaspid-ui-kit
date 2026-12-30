import { createPattern } from './patterns/Pattern'
import { CapacityPickerView } from './patterns/views/CapacityPicker'

export type { CapacityPickerProps } from './patterns/views/CapacityPicker'

/** Capacity. */
export const CapacityPicker = createPattern(CapacityPickerView)
