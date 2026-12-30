import { createPattern } from './patterns/Pattern'
import { QueryEditorView } from './patterns/views/QueryEditor'

export type { QueryEditorProps } from './patterns/views/QueryEditor'

/** Fragments of the request. */
export const QueryEditor = createPattern(QueryEditorView)
