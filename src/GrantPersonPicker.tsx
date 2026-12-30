import { createPattern } from './patterns/Pattern'
import { GrantPersonPickerView } from './patterns/views/GrantPersonPicker'

export type { GrantPersonPickerProps } from './patterns/views/GrantPersonPicker'

/** Expert / Grants. */
export const GrantPersonPicker = createPattern(GrantPersonPickerView)
