import { createPattern } from './patterns/Pattern'
import { CallPanelView } from './patterns/views/CallPanel'

export type { CallPanelProps } from './patterns/views/CallPanel'

/** Call panel. */
export const CallPanel = createPattern(CallPanelView)
