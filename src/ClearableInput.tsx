import { createPattern } from './patterns/Pattern'
import { ClearableInputView } from './patterns/views/ClearableInput'

export type { ClearableInputProps } from './patterns/views/ClearableInput'

/** Cleared field. */
export const ClearableInput = createPattern(ClearableInputView)
