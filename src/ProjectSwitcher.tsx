import { createPattern } from './patterns/Pattern'
import { ProjectSwitcherView } from './patterns/views/ProjectSwitcher'

export type { ProjectSwitcherProps } from './patterns/views/ProjectSwitcher'

/** Project switcher. */
export const ProjectSwitcher = createPattern(ProjectSwitcherView)
