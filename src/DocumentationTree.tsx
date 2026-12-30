import { createPattern } from './patterns/Pattern'
import { DocumentationTreeView } from './patterns/views/DocumentationTree'

export type { DocumentationTreeProps } from './patterns/views/DocumentationTree'

/** Reference tree. */
export const DocumentationTree = createPattern(DocumentationTreeView)
