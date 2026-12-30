import { createPattern } from './patterns/Pattern'
import { TokenEditorView } from './patterns/views/TokenEditor'

export type { TokenEditorProps } from './patterns/views/TokenEditor'

/** Accent editor. */
export const TokenEditor = createPattern(TokenEditorView)
