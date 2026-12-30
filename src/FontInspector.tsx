import { createPattern } from './patterns/Pattern'
import { FontInspectorView } from './patterns/views/FontInspector'

export type { FontInspectorProps } from './patterns/views/FontInspector'

/** Type size. */
export const FontInspector = createPattern(FontInspectorView)
