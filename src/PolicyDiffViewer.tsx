import { createPattern } from './patterns/Pattern'
import { PolicyDiffViewerView } from './patterns/views/PolicyDiffViewer'

export type { PolicyDiffViewerProps } from './patterns/views/PolicyDiffViewer'

/** Difference / Insurance. */
export const PolicyDiffViewer = createPattern(PolicyDiffViewerView)
