import { createPattern } from './patterns/Pattern'
import { ShortcutInputView } from './patterns/views/ShortcutInput'

export type { ShortcutInputProps } from './patterns/views/ShortcutInput'

/** Entering a combination. */
export const ShortcutInput = createPattern(ShortcutInputView)
