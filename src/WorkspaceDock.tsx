import { createPattern } from './patterns/Pattern'
import { WorkspaceDockView } from './patterns/views/WorkspaceDock'

export type { WorkspaceDockProps } from './patterns/views/WorkspaceDock'

/** Application dock. */
export const WorkspaceDock = createPattern(WorkspaceDockView)
