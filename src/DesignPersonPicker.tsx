import { createPattern } from './patterns/Pattern'
import { DesignPersonPickerView } from './patterns/views/DesignPersonPicker'

export type { DesignPersonPickerProps } from './patterns/views/DesignPersonPicker'

/** Expert / Designing. */
export const DesignPersonPicker = createPattern(DesignPersonPickerView)
