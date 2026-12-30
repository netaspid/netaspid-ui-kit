import { createPattern } from './patterns/Pattern'
import { DiffViewerView } from './patterns/views/DiffViewer'

export type { DiffViewerProps } from './patterns/views/DiffViewer'

/** Version comparison. */
export const DiffViewer = createPattern(DiffViewerView)
