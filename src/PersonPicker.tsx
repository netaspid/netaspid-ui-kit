import { createPattern } from './patterns/Pattern'
import { PersonPickerView } from './patterns/views/PersonPicker'

export type { PersonPickerProps } from './patterns/views/PersonPicker'

/** Selection of staff. */
export const PersonPicker = createPattern(PersonPickerView)
