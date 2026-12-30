import { createPattern } from './patterns/Pattern'
import { EstatePriorityPickerView } from './patterns/views/EstatePriorityPicker'

export type { EstatePriorityPickerProps } from './patterns/views/EstatePriorityPicker'

/** Priority / Real estate. */
export const EstatePriorityPicker = createPattern(EstatePriorityPickerView)
