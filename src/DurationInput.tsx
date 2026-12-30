import { createPattern } from './patterns/Pattern'
import { DurationInputView } from './patterns/views/DurationInput'

export type { DurationInputProps } from './patterns/views/DurationInput'

/** Duration. */
export const DurationInput = createPattern(DurationInputView)
