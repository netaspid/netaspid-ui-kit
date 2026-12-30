import { createPattern } from './patterns/Pattern'
import { QuorumPanelView } from './patterns/views/QuorumPanel'

export type { QuorumPanelProps } from './patterns/views/QuorumPanel'

/** Voices of the cluster. */
export const QuorumPanel = createPattern(QuorumPanelView)
