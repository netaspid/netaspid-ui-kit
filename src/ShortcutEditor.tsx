import { createPattern } from './patterns/Pattern'
import { ShortcutEditorView } from './patterns/views/ShortcutEditor'

export type { ShortcutEditorProps } from './patterns/views/ShortcutEditor'

/** Keyboard shortcuts. */
export const ShortcutEditor = createPattern(ShortcutEditorView)
