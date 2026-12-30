import { createPattern } from './patterns/Pattern'
import { ThemeEditorView } from './patterns/views/ThemeEditor'

export type { ThemeEditorProps } from './patterns/views/ThemeEditor'

/** Theme editor. */
export const ThemeEditor = createPattern(ThemeEditorView)
