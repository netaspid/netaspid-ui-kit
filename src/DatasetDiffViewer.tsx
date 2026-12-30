import { createPattern } from './patterns/Pattern'
import { DatasetDiffViewerView } from './patterns/views/DatasetDiffViewer'

export type { DatasetDiffViewerProps } from './patterns/views/DatasetDiffViewer'

/** Difference / Data markup. */
export const DatasetDiffViewer = createPattern(DatasetDiffViewerView)
