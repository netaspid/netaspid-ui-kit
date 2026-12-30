import { createPattern } from './patterns/Pattern'
import { FileTypePickerView } from './patterns/views/FileTypePicker'

export type { FileTypePickerProps } from './patterns/views/FileTypePicker'

/** File format. */
export const FileTypePicker = createPattern(FileTypePickerView)
