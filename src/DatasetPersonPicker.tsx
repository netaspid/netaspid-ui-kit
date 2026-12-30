import { createPattern } from './patterns/Pattern'
import { DatasetPersonPickerView } from './patterns/views/DatasetPersonPicker'

export type { DatasetPersonPickerProps } from './patterns/views/DatasetPersonPicker'

/** Expert / Data markup. */
export const DatasetPersonPicker = createPattern(DatasetPersonPickerView)
