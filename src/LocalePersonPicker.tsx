import { createPattern } from './patterns/Pattern'
import { LocalePersonPickerView } from './patterns/views/LocalePersonPicker'

export type { LocalePersonPickerProps } from './patterns/views/LocalePersonPicker'

/** Expert / Translations. */
export const LocalePersonPicker = createPattern(LocalePersonPickerView)
