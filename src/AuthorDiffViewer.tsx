import { createPattern } from './patterns/Pattern'
import { AuthorDiffViewerView } from './patterns/views/AuthorDiffViewer'

export type { AuthorDiffViewerProps } from './patterns/views/AuthorDiffViewer'

/** Difference / Publisher. */
export const AuthorDiffViewer = createPattern(AuthorDiffViewerView)
