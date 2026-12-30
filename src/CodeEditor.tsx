import { createPattern } from './patterns/Pattern'
import { CodeEditorView } from './patterns/views/CodeEditor'

export type { CodeEditorProps } from './patterns/views/CodeEditor'

/** Markup editor. */
export const CodeEditor = createPattern(CodeEditorView)
