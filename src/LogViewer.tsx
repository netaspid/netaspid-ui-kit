import { createPattern } from './patterns/Pattern'
import { LogViewerView } from './patterns/views/LogViewer'

export type { LogViewerProps } from './patterns/views/LogViewer'

/** The flow of events. */
export const LogViewer = createPattern(LogViewerView)
