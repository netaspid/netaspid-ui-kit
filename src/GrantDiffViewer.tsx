import { createPattern } from './patterns/Pattern'
import { GrantDiffViewerView } from './patterns/views/GrantDiffViewer'

export type { GrantDiffViewerProps } from './patterns/views/GrantDiffViewer'

/** Difference / Grants. */
export const GrantDiffViewer = createPattern(GrantDiffViewerView)
