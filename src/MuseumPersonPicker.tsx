import { createPattern } from './patterns/Pattern'
import { MuseumPersonPickerView } from './patterns/views/MuseumPersonPicker'

export type { MuseumPersonPickerProps } from './patterns/views/MuseumPersonPicker'

/** Expert / Museum funds. */
export const MuseumPersonPicker = createPattern(MuseumPersonPickerView)
