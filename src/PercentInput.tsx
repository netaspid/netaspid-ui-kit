import { createPattern } from './patterns/Pattern'
import { PercentInputView } from './patterns/views/PercentInput'

export type { PercentInputProps } from './patterns/views/PercentInput'

/** Percentage field. */
export const PercentInput = createPattern(PercentInputView)
