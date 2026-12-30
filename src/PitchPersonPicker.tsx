import { createPattern } from './patterns/Pattern'
import { PitchPersonPickerView } from './patterns/views/PitchPersonPicker'

export type { PitchPersonPickerProps } from './patterns/views/PitchPersonPicker'

/** Expert / Advertising agency. */
export const PitchPersonPicker = createPattern(PitchPersonPickerView)
