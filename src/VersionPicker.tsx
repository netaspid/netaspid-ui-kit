import { createPattern } from './patterns/Pattern'
import { VersionPickerView } from './patterns/views/VersionPicker'

export type { VersionPickerProps } from './patterns/views/VersionPicker'

/** Choice of editorial selection. */
export const VersionPicker = createPattern(VersionPickerView)
