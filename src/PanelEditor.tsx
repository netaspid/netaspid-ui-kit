import { createPattern } from './patterns/Pattern'
import { PanelEditorView } from './patterns/views/PanelEditor'

export type { PanelEditorProps } from './patterns/views/PanelEditor'

/** Panel settings. */
export const PanelEditor = createPattern(PanelEditorView)
