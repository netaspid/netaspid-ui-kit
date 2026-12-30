import { createPattern } from './patterns/Pattern'
import { KeyboardHintView } from './patterns/views/KeyboardHint'

export type { KeyboardHintProps } from './patterns/views/KeyboardHint'

/** Tip of combination. */
export const KeyboardHint = createPattern(KeyboardHintView)
