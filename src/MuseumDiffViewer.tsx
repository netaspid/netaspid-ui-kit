import { createPattern } from './patterns/Pattern'
import { MuseumDiffViewerView } from './patterns/views/MuseumDiffViewer'

export type { MuseumDiffViewerProps } from './patterns/views/MuseumDiffViewer'

/** Difference / Museum funds. */
export const MuseumDiffViewer = createPattern(MuseumDiffViewerView)
