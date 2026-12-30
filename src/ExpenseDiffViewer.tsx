import { createPattern } from './patterns/Pattern'
import { ExpenseDiffViewerView } from './patterns/views/ExpenseDiffViewer'

export type { ExpenseDiffViewerProps } from './patterns/views/ExpenseDiffViewer'

/** Difference / Advance reports. */
export const ExpenseDiffViewer = createPattern(ExpenseDiffViewerView)
