import { createPattern } from './patterns/Pattern'
import { ScaleInputView } from './patterns/views/ScaleInput'

export type { ScaleInputProps } from './patterns/views/ScaleInput'

/** Input on a scale. */
export const ScaleInput = createPattern(ScaleInputView)
