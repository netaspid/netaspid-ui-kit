import { createPattern } from './patterns/Pattern'
import { MunicipalPriorityPickerView } from './patterns/views/MunicipalPriorityPicker'

export type { MunicipalPriorityPickerProps } from './patterns/views/MunicipalPriorityPicker'

/** Priority / Urban services. */
export const MunicipalPriorityPicker = createPattern(MunicipalPriorityPickerView)
