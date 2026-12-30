import { createPattern } from './patterns/Pattern'
import { PolicyPersonPickerView } from './patterns/views/PolicyPersonPicker'

export type { PolicyPersonPickerProps } from './patterns/views/PolicyPersonPicker'

/** Expert / Insurance. */
export const PolicyPersonPicker = createPattern(PolicyPersonPickerView)
