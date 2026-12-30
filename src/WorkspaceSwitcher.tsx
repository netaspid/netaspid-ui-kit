import { createPattern } from './patterns/Pattern'
import { WorkspaceSwitcherView } from './patterns/views/WorkspaceSwitcher'

export type { WorkspaceSwitcherProps } from './patterns/views/WorkspaceSwitcher'

/** Workspaces. */
export const WorkspaceSwitcher = createPattern(WorkspaceSwitcherView)
