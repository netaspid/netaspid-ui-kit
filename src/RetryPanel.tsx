import { createPattern } from './patterns/Pattern'
import { RetryPanelView } from './patterns/views/RetryPanel'

export type { RetryPanelProps } from './patterns/views/RetryPanel'

/** Retry an operation. */
export const RetryPanel = createPattern(RetryPanelView)
