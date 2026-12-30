import { createPattern } from './patterns/Pattern'
import { PipelineMonitorView } from './patterns/views/PipelineMonitor'

export type { PipelineMonitorProps } from './patterns/views/PipelineMonitor'

/** Graph of implementation. */
export const PipelineMonitor = createPattern(PipelineMonitorView)
