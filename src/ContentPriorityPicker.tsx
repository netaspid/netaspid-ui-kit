import { createPattern } from './patterns/Pattern'
import { ContentPriorityPickerView } from './patterns/views/ContentPriorityPicker'

export type { ContentPriorityPickerProps } from './patterns/views/ContentPriorityPicker'

/** Priority / Editorial. */
export const ContentPriorityPicker = createPattern(ContentPriorityPickerView)
