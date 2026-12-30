import { createPattern } from './patterns/Pattern'
import { LocaleDiffViewerView } from './patterns/views/LocaleDiffViewer'

export type { LocaleDiffViewerProps } from './patterns/views/LocaleDiffViewer'

/** Difference / Translations. */
export const LocaleDiffViewer = createPattern(LocaleDiffViewerView)
