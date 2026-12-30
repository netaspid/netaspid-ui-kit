import { createPattern } from './patterns/Pattern'
import { DesignDiffViewerView } from './patterns/views/DesignDiffViewer'

export type { DesignDiffViewerProps } from './patterns/views/DesignDiffViewer'

/** Difference / Designing. */
export const DesignDiffViewer = createPattern(DesignDiffViewerView)
