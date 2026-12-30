import { createPattern } from './patterns/Pattern'
import { AssigneePickerView } from './patterns/views/AssigneePicker'

export type { AssigneePickerProps } from './patterns/views/AssigneePicker'

/** Executive. */
export const AssigneePicker = createPattern(AssigneePickerView)
