import { createPattern } from './patterns/Pattern'
import { AuthorPersonPickerView } from './patterns/views/AuthorPersonPicker'

export type { AuthorPersonPickerProps } from './patterns/views/AuthorPersonPicker'

/** Expert / Publisher. */
export const AuthorPersonPicker = createPattern(AuthorPersonPickerView)
