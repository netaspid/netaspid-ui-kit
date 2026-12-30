import { createPattern } from './patterns/Pattern'
import { VlanPickerView } from './patterns/views/VlanPicker'

export type { VlanPickerProps } from './patterns/views/VlanPicker'

/** Network segment. */
export const VlanPicker = createPattern(VlanPickerView)
