import { createPattern } from './patterns/Pattern'
import { SystemMonitorView } from './patterns/views/SystemMonitor'

export type { SystemMonitorProps } from './patterns/views/SystemMonitor'

/** Resource monitor. */
export const SystemMonitor = createPattern(SystemMonitorView)
