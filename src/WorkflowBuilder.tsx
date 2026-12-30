import { createPattern } from './patterns/Pattern'
import { WorkflowBuilderView } from './patterns/views/WorkflowBuilder'

export type { WorkflowBuilderProps } from './patterns/views/WorkflowBuilder'

/** Process editor. */
export const WorkflowBuilder = createPattern(WorkflowBuilderView)
